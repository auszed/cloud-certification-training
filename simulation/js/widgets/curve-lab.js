/* Overfitting explainer: training versus validation curves, learning rate, early stopping, scaling out, and catastrophic forgetting. Curves are illustrative. */
App.widgets['curve-lab'] = function (stageEl, controlsEl) {
  const E = 40, X0 = 12, Y0 = 76, W = 144, H = 62;
  const FITS = {
    under: [e => 0.62 - 0.08 * (1 - Math.exp(-e / 8)), e => 0.66 - 0.08 * (1 - Math.exp(-e / 8)), 'Underfitting: both losses stay high and close together. The model is too simple for the pattern. Add capacity (deeper trees, more layers), better features, or train longer.'],
    over: [e => 0.6 * Math.exp(-e / 7) + 0.02, e => 0.6 * Math.exp(-e / 7) + 0.14 + 0.006 * Math.max(0, e - 9) ** 1.25, 'Overfitting: training loss keeps falling while validation loss turns up after about 10 epochs. The model memorizes the training rows. Regularize (L1/L2, dropout, shallower trees), add data or augmentation, or stop early.'],
    good: [e => 0.6 * Math.exp(-e / 9) + 0.1, e => 0.6 * Math.exp(-e / 9) + 0.15, 'A good fit: validation loss follows training loss down and levels off with a small, stable gap. XGBoost got there with `max_depth` lowered, `subsample` 0.8 and a larger `lambda` (L2).'],
  };
  const X = e => X0 + Math.round((e / E) * W), Y = v => Y0 - Math.round(Math.min(1, v / 0.7) * H);

  /** Draw a curve as 1 px dots per epoch step. */
  const curve = (S, f, c, until = E) => { for (let e = 0; e <= until; e += 0.5) S.rect(X(e), Y(f(e)), 1, 1, c); };
  const axes = (S, label) => { S.rect(X0, Y0 - H, 1, H + 1, 'line'); S.rect(X0, Y0, W + 1, 1, 'line'); S.text(label, 2, 2, 'muted'); S.text('EPOCHS', 120, 82, 'muted'); };
  const legend = S => { S.rect(2, 90, 6, 2, 'd1'); S.text('TRAIN', 11, 88, 'muted'); S.rect(52, 90, 6, 2, 'warn'); S.text('VALIDATION', 61, 88, 'muted'); };

  const views = {
    fit(S, k) {
      const [tr, va, note] = FITS[k.ui.fit];
      axes(S, 'LOSS'); curve(S, tr, 'd1'); curve(S, va, 'warn'); legend(S);
      return { label: note, readout: [k.p(note)] };
    },

    lr(S, k) {
      const lr = k.ui.lr, f = {
        low: e => 0.65 - 0.004 * e,
        good: e => 0.6 * Math.exp(-e / 6) + 0.08,
        high: e => Math.min(0.69, 0.3 + 0.12 * Math.abs(Math.sin(e * 1.7)) + 0.008 * e),
      }[lr];
      axes(S, 'TRAINING LOSS'); curve(S, f, lr === 'high' ? 'bad' : 'd1');
      const note = {
        low: 'Learning rate too low: the loss creeps down, and training would take far more epochs. Raise it, or let tuning search a log range.',
        good: 'A good learning rate: fast at first, then smooth convergence.',
        high: 'Learning rate too high: the loss jumps around and drifts up instead of settling. Lower it, add warmup, or clip gradients. Exploding values (NaN loss) are the extreme case.',
      }[lr];
      return { label: note, readout: [k.p(note), k.p('Convergence problems show up in the training loss alone. Overfitting needs the validation curve too. Log both, for example to MLflow, and read them before changing anything.')] };
    },

    early(S, k) {
      const [tr, va] = FITS.over, best = 10, stop = Math.min(E, best + k.ui.patience);
      axes(S, 'LOSS'); curve(S, tr, 'd1', stop); curve(S, va, 'warn', stop);
      for (let y = Y0 - H; y < Y0; y += 3) S.px(X(stop), y, 'ok');
      S.circle(X(best), Y(va(best)), 2, 'accent');
      legend(S);
      const saved = Math.round(100 * (1 - stop / E));
      return {
        label: `Early stopping with patience ${k.ui.patience}: training stops at epoch ${stop}, ${saved}% fewer epochs, keeping the best model from epoch ${best}.`,
        readout: [k.p(`Validation loss is lowest at epoch ${best}. With a patience of ${k.ui.patience} epochs without improvement, training stops at epoch ${stop}: ${saved}% of the compute saved, and the model from epoch ${best} is kept.`),
          k.p('XGBoost: `early_stopping_rounds`. Tuning jobs: early stopping `Auto` stops whole training jobs that are not improving the objective metric.')],
      };
    },

    scale(S, k) {
      const n = k.ui.gpus, eff = 0.92 ** Math.log2(n), hours = 16 / (n * eff);
      S.text('TRAINING TIME', 2, 2, 'muted');
      [1, 2, 4, 8, 16].forEach((g, i) => {
        const h = 16 / (g * 0.92 ** Math.log2(g)), on = g === n;
        S.text(`${g} GPU`, 2, 14 + i * 14, on ? 'text' : 'muted');
        k.bar(S, 50, 14 + i * 14, 80, 7, h, 16, on ? 'accent' : 'border');
        S.text(`${h.toFixed(1)}H`, 134, 14 + i * 14, on ? 'text' : 'muted');
      });
      S.text(`BATCH ${32 * n}`, 2, 88, 'muted');
      return {
        label: `${n} GPUs with data parallelism: about ${hours.toFixed(1)} hours instead of 16.`,
        readout: [k.p(`Data parallelism: ${n} replicas each process a slice of every batch, so the global batch is 32 x ${n} = ${32 * n}. Time drops to about ${hours.toFixed(1)} hours; communication costs a little efficiency per doubling (illustrative). Larger global batches often need a higher learning rate.`),
          k.p('Model parallelism is for models too large for one GPU. Managed spot training cuts cost by up to 90%; save checkpoints to S3 so interrupted jobs resume.')],
      };
    },

    forget(S, k) {
      const m = k.ui.mix, ep = k.ui.epochs;
      const fall = { none: 1, mix: 0.35, lora: 0.25 }[m];
      const newTask = 40 + 50 * (1 - Math.exp(-ep / 2)), oldTask = 85 - fall * 9 * ep;
      S.text('SCORES AFTER FINE-TUNING', 2, 2, 'muted');
      S.text('NEW TASK', 2, 18, 'text'); k.bar(S, 2, 28, 120, 8, newTask, 100, 'ok'); S.text(`${Math.round(newTask)}`, 128, 28, 'text');
      S.text('OLD SKILLS', 2, 46, 'text'); k.bar(S, 2, 56, 120, 8, Math.max(0, oldTask), 100, oldTask < 60 ? 'bad' : 'd1'); S.text(`${Math.round(Math.max(0, oldTask))}`, 128, 56, 'text');
      S.text(`${ep} EPOCHS`, 2, 80, 'muted');
      const note = {
        none: 'Fine-tuning only on support chats: the new task improves, but general skills such as summarizing or answering in Spanish fade with every epoch. That is catastrophic forgetting.',
        mix: 'Mixing general examples into the fine-tuning data keeps the old skills in practice, so they fade far less.',
        lora: 'Parameter-efficient fine-tuning such as LoRA changes only a small set of added weights and tends to forget less. Fewer epochs and a lower learning rate help too.',
      }[m];
      return { label: `${note} New task ${Math.round(newTask)}, old skills ${Math.round(Math.max(0, oldTask))}.`, readout: [k.p(note), k.p('Always evaluate the old tasks on held-out data as well as the new one.')] };
    },
  };

  const tools = {
    fit: k => [k.seg('Model', 'fit', [['under', 'Too simple'], ['over', 'Too complex'], ['good', 'Regularized']])],
    lr: k => [k.seg('Learning rate', 'lr', [['low', 'Too low'], ['good', 'Good'], ['high', 'Too high']])],
    early: k => [k.slider('Patience, epochs', 'patience', 1, 20, 1)],
    scale: k => [k.seg('GPUs', 'gpus', [[1, '1'], [2, '2'], [4, '4'], [8, '8'], [16, '16']])],
    forget: k => [k.slider('Epochs', 'epochs', 1, 8, 1), k.seg('Mitigation', 'mix', [['none', 'None'], ['mix', 'Mix general data'], ['lora', 'LoRA']])],
  };

  return App.xpWidget(stageEl, controlsEl, { defaults: { view: 'fit', fit: 'over', lr: 'good', patience: 5, gpus: 1, epochs: 3, mix: 'none' }, views, tools });
};
