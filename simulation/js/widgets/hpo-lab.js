/* Hyperparameter search explainer: grid, random, Bayesian and Hyperband search over a 2D space, parallelism, and log scaling. The objective surface is synthetic. */
App.widgets['hpo-lab'] = function (stageEl, controlsEl) {
  const GX = 4, GY = 12, GW = 96, GH = 72;
  /** Synthetic validation score over u (log learning rate, 0-1) and v (max_depth, 0-1); best near (0.62, 0.38). */
  const objective = (u, v) => 0.95 - 0.9 * ((u - 0.62) ** 2 + 0.8 * (v - 0.38) ** 2) - 0.05 * Math.sin(9 * u) * Math.cos(7 * v);
  let seed = 3;
  const rnd = () => ((seed = (seed * 48271) % 2147483647) / 2147483647);

  /** Sample n points with a strategy; returns [u, v, score, stoppedEarly]. */
  function sample(strategy, n, parallel) {
    seed = 3;
    const pts = [];
    if (strategy === 'grid') {
      const side = Math.max(2, Math.round(Math.sqrt(n)));
      for (let i = 0; i < side; i++) for (let j = 0; j < side; j++) if (pts.length < n) pts.push([(i + 0.5) / side, (j + 0.5) / side]);
    } else if (strategy === 'bayes') {
      while (pts.length < n) {
        const best = pts.length ? pts.reduce((b, p) => (objective(...p) > objective(...b) ? p : b)) : null;
        for (let b = 0; b < parallel && pts.length < n; b++) {
          const explore = !best || rnd() < 0.3;
          pts.push(explore ? [rnd(), rnd()] : [Math.min(1, Math.max(0, best[0] + (rnd() - 0.5) * 0.25)), Math.min(1, Math.max(0, best[1] + (rnd() - 0.5) * 0.25))]);
        }
      }
    } else for (let i = 0; i < n; i++) pts.push([rnd(), rnd()]);
    return pts.map(([u, v]) => [u, v, objective(u, v), strategy === 'hyperband' && objective(u, v) < 0.75]);
  }

  const views = {
    search(S, k) {
      const pts = sample(k.ui.strategy, k.ui.jobs, k.ui.parallel), best = pts.reduce((b, p) => (p[2] > b[2] ? p : b));
      for (let x = 0; x < GW; x += 4) for (let y = 0; y < GH; y += 4) {
        const s = objective(x / GW, 1 - y / GH);
        if (s > 0.85) S.rect(GX + x, GY + y, 4, 4, 'surface2');
        else if (s > 0.7) S.dither(GX + x, GY + y, 4, 4, 'surface2');
      }
      S.outline(GX - 1, GY - 1, GW + 2, GH + 2, 'line');
      pts.forEach(([u, v, , stopped]) => S.rect(GX + Math.round(u * (GW - 3)), GY + Math.round((1 - v) * (GH - 3)), 3, 3, stopped ? 'border' : 'd1'));
      S.rect(GX + Math.round(best[0] * (GW - 3)) - 1, GY + Math.round((1 - best[1]) * (GH - 3)) - 1, 5, 5, 'accent');
      S.text('DEPTH', 4, 2, 'muted'); S.text('LEARNING RATE', 4, 88, 'muted');
      S.text('BEST', 106, 14, 'muted'); S.text(best[2].toFixed(3), 106, 24, 'text');
      S.text('JOBS', 106, 40, 'muted'); S.text(String(pts.length), 106, 50, 'text');
      const stopped = pts.filter(p => p[3]).length;
      if (stopped) { S.text('STOPPED', 106, 66, 'muted'); S.text(String(stopped), 106, 76, 'warn'); }
      const note = {
        grid: 'Grid search tries every combination of the categorical values you list. It is exhaustive and reproducible, but the cost multiplies with every hyperparameter, and in SageMaker AI it supports only categorical parameters.',
        random: 'Random search picks each job\'s values independently, so it ignores earlier results. That lets it run the most jobs in parallel, and it covers wide ranges better than a grid.',
        bayes: 'Bayesian optimization, the default, treats tuning as a regression problem: it models the score from finished jobs and picks the next values where improvement is likely. It needs fewer jobs, but it learns between rounds, so many parallel jobs reduce its benefit.',
        hyperband: 'Hyperband starts many configurations with a small budget and uses intermediate results to stop the weak ones (grey) and give their epochs to the strong ones. It suits iterative algorithms that report a metric each epoch, and it scales to many parallel jobs.',
      }[k.ui.strategy];
      return {
        label: `${k.ui.strategy} search, ${pts.length} jobs: best score ${best[2].toFixed(3)}.`,
        readout: [k.p(`${note}`), k.p(`Best validation score after ${pts.length} jobs: ${best[2].toFixed(3)}; the best possible is about 0.95 (synthetic). Lighter shading marks the good region.`)],
      };
    },

    scale(S, k) {
      const log = k.ui.scaling === 'log';
      S.text('LEARNING RATE 0.0001 TO 1', 2, 2, 'muted');
      S.rect(4, 40, 150, 1, 'line');
      ['0.0001', '0.001', '0.01', '0.1', '1'].forEach((t, i) => {
        const x = log ? 4 + i * 37 : 4 + Math.round((10 ** (i - 4)) * 150);
        S.rect(x, 37, 1, 7, 'line'); if (log || i === 4 || i === 0) S.text(t, Math.min(x, 128), 48, 'muted');
      });
      seed = 11;
      let small = 0;
      for (let i = 0; i < 20; i++) {
        const r = rnd(), value = log ? 10 ** (-4 + 4 * r) : 0.0001 + r * 0.9999, x = 4 + Math.round(log ? r * 150 : value * 150);
        if (value < 0.1) small++;
        S.rect(x, 26, 2, 6, 'd1');
      }
      S.text(`${small} OF 20 BELOW 0.1`, 2, 66, small > 5 ? 'ok' : 'bad');
      return {
        label: `${log ? 'Logarithmic' : 'Linear'} scaling: ${small} of 20 samples below 0.1.`,
        readout: [k.p(log ? 'Logarithmic scaling samples evenly across orders of magnitude, so values from 0.0001 to 0.1 get three quarters of the jobs. Use it for learning rates and regularization weights.' : 'With linear scaling, almost every random value between 0.0001 and 1 lands above 0.1, so the small learning rates that usually work best are barely tried.'),
          k.p('Scaling types: `Auto`, `Linear`, `Logarithmic` and `ReverseLogarithmic` (for values close to 1, such as momentum).')],
      };
    },
  };

  const tools = {
    search: k => [k.seg('Strategy', 'strategy', [['grid', 'Grid'], ['random', 'Random'], ['bayes', 'Bayesian'], ['hyperband', 'Hyperband']]),
      k.slider('Training jobs', 'jobs', 4, 40, 4), k.ui.strategy === 'bayes' && k.slider('Parallel jobs', 'parallel', 1, 20, 1)].filter(Boolean),
    scale: k => [k.seg('Scaling', 'scaling', [['linear', 'Linear'], ['log', 'Logarithmic']])],
  };

  return App.xpWidget(stageEl, controlsEl, { defaults: { view: 'search', strategy: 'grid', jobs: 16, parallel: 2, scaling: 'linear' }, views, tools });
};
