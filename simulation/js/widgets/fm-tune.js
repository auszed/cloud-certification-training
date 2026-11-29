/* FM customization explainer: pick the lightest fix for a problem, the data each method needs, and build-versus-buy tradeoffs. */
App.widgets['fm-tune'] = function (stageEl, controlsEl) {
  const LADDER = ['PROMPT', 'RAG', 'SUPERVISED FT', 'REINFORCEMENT FT', 'DISTILLATION', 'CONTINUED PT'];
  const PROBLEMS = {
    format: ['Answers come in a different format each time', 'PROMPT', 'State the exact output format and allowed values, and add a few examples (few-shot). It is the fastest and cheapest fix, so try it first. Bedrock Prompt Management versions the prompt.'],
    facts: ['It does not know this month\'s return policy', 'RAG', 'Knowledge that changes, or must be cited, belongs in a knowledge base, not in the weights. Retrieval adds it at question time.'],
    style: ['The support tone and structure are inconsistent even with examples', 'SUPERVISED FT', 'Supervised fine-tuning trains on labeled prompt-response pairs, so the model adopts the behavior and style consistently.'],
    reward: ['Generated price rules must pass the shop\'s validator, but nobody can write ideal answers', 'REINFORCEMENT FT', 'Reinforcement fine-tuning needs prompts and a reward function, such as a Lambda function that runs the validator, instead of labeled answers.'],
    cost: ['The large model is accurate but too slow and expensive', 'DISTILLATION', 'Distillation lets the large teacher model answer your prompts and fine-tunes a smaller student model on those answers.'],
    jargon: ['It misreads the shop\'s parts catalog codes and trade jargon', 'CONTINUED PT', 'Continued pre-training on lots of raw, unlabeled domain text teaches vocabulary and domain knowledge. For Amazon Nova it runs on SageMaker AI, and it is usually followed by supervised fine-tuning.'],
  };
  const DATA = {
    sft: ['SUPERVISED FT', ['PROMPT: CHAIN FOR 11S?', 'COMPLETION: AN 11S CHAIN'], 'JSONL with a `prompt` and a `completion` per line, or the Converse message format (system, user and assistant messages) for models that use it. Add a validation set, and screen the pairs with guardrails.'],
    rft: ['REINFORCEMENT FT', ['PROMPT: PRICE RULE FOR..', 'REWARD: LAMBDA GRADER'], 'Prompts only, from a dataset or from existing Bedrock invocation logs. A reward function grades each response: rule-based code in Lambda, or an AI judge for subjective tasks.'],
    distill: ['DISTILLATION', ['PROMPT: WHERE IS ORDER..', 'TEACHER WRITES ANSWERS'], 'Prompts that represent the use case; production invocation logs work too. Bedrock generates the teacher\'s responses and uses them to fine-tune the student.'],
    cpt: ['CONTINUED PT', ['TEXT: RD-11 CASSETTE FITS', 'RAW TEXT - NO LABELS'], 'Large amounts of raw domain text, one text field per record. Blend in general text to limit catastrophic forgetting.'],
  };
  const OPTIONS = {
    service: ['AI SERVICE', [5, 1, 1, 1], 'A purpose-built AI service such as Amazon Comprehend: no training, no ML team, but only the tasks it was built for.'],
    fm: ['FM ON BEDROCK', [5, 2, 2, 1], 'A pre-trained FM through an API, steered with prompts and RAG: fast to ship, pay per token, general skills.'],
    tuned: ['CUSTOMIZED FM', [3, 3, 3, 3], 'A fine-tuned or distilled FM: better on your task, but you pay for training and storage, and need good data.'],
    custom: ['OWN MODEL', [1, 5, 5, 5], 'A model you train in SageMaker AI, such as XGBoost on tabular data: full control and often the cheapest per prediction, but the most work and data.'],
  };

  const views = {
    ladder(S, k) {
      const [, pick] = PROBLEMS[k.ui.problem];
      S.text('LIGHTEST FIX FIRST', 2, 2, 'muted');
      LADDER.forEach((name, i) => {
        const on = name === pick;
        k.labelBox(S, 2 + i * 4, 12 + i * 13, 100, name, on ? 'accent' : 'border', on ? 'surface2' : 'surface');
      });
      S.text('MORE', 124, 44, 'muted'); S.text('EFFORT', 120, 54, 'muted'); S.rect(134, 62, 1, 20, 'muted');
      const [q, , note] = PROBLEMS[k.ui.problem];
      return { label: `${q}: ${pick.toLowerCase()}. ${note}`, readout: [k.p(`"${q}": `, App.h('strong', null, pick.toLowerCase()), '.'), k.p(note)] };
    },

    data(S, k) {
      const [title, lines, note] = DATA[k.ui.method];
      S.text(title, 2, 2, 'muted');
      S.box(2, 14, 156, 34, 'surface2', 'line');
      lines.forEach((l, i) => S.text(l.toUpperCase().slice(0, 25), 6, 20 + i * 12, i ? 'muted' : 'text'));
      S.text('ONE RECORD PER LINE', 2, 60, 'muted');
      return { label: `${title.toLowerCase()} data: ${note}`, readout: [k.p(note), k.p('Training is charged by tokens processed (dataset tokens x epochs) plus monthly storage. A custom model then runs on demand through a custom model deployment, or on Provisioned Throughput.')] };
    },

    tradeoff(S, k) {
      const [name, vals, note] = OPTIONS[k.ui.option];
      S.text(name, 2, 2, 'muted');
      ['SPEED TO SHIP', 'CONTROL', 'DATA NEEDED', 'ML EFFORT'].forEach((t, i) => {
        const y = 16 + i * 18;
        S.text(t, 2, y, 'text');
        for (let j = 0; j < 5; j++) S.rect(90 + j * 13, y, 10, 7, j < vals[i] ? (i === 0 ? 'ok' : i === 1 ? 'd1' : 'warn') : 'surface2');
      });
      return { label: `${name.toLowerCase()}: ${note}`, readout: [k.p(note)] };
    },
  };

  const tools = {
    ladder: k => [k.seg('Problem', 'problem', [['format', 'Format'], ['facts', 'Fresh facts'], ['style', 'Style'], ['reward', 'Measurable goal'], ['cost', 'Cost'], ['jargon', 'Jargon']])],
    data: k => [k.seg('Method', 'method', [['sft', 'Supervised'], ['rft', 'Reinforcement'], ['distill', 'Distillation'], ['cpt', 'Continued pre-training']])],
    tradeoff: k => [k.seg('Option', 'option', [['service', 'AI service'], ['fm', 'FM on Bedrock'], ['tuned', 'Customized FM'], ['custom', 'Own model']])],
  };

  return App.xpWidget(stageEl, controlsEl, { defaults: { view: 'ladder', problem: 'format', method: 'sft', option: 'fm' }, views, tools });
};
