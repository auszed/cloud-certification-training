/* Click-based lesson exercises. Each widget renders into box and returns {check}, where check() marks the answer and returns a score 0-1. */
App.EX_LABELS = {
  sort: 'Sort the statements',
  blanks: 'Fill the blanks',
  trace: 'Trace a request',
  build: 'Build the diagram',
  flaw: 'Find the flaw',
  order: 'Put the steps in order',
  complete: 'Complete the diagram',
  pick: 'Pick the services',
};

/** A row of diagram boxes joined by arrows; nodes = [{label, cls, cap, note, onclick}]. */
App.flowRow = function (nodes) {
  const h = App.h;
  return h('div', { class: 'dg-flow' }, nodes.map((n, i) => [
    i > 0 && h('div', { class: 'dg-arrow' }, App.icon('arrow')),
    h('div', { class: 'dg-col' },
      n.cap && h('div', { class: 'dg-cap' }, n.cap),
      h('div', { class: `dg-node ${n.cls || ''}`, onclick: n.onclick }, n.label),
      n.note && h('div', { class: 'dg-cap' }, n.note))]));
};

/** Chips the learner clicks in sequence, with Undo and Clear; shared by trace and order. */
App.sequencePicker = function (box, tiles, hint, drawPath) {
  const h = App.h;
  const state = { path: [], locked: false };
  const pathBox = h('div'), pool = h('div', { class: 'chips' });
  const draw = () => {
    App.fill(pathBox, state.path.length ? drawPath(state.path) : h('p', { class: 'muted small' }, hint));
    tools.hidden = state.locked;
    App.fill(pool, tiles.map((t, i) => h('button', {
      class: `chip ${state.path.includes(i) ? 'used' : ''}`,
      onclick: () => { if (!state.locked) { state.path.push(i); draw(); } },
    }, t)));
  };
  const tools = h('div', { class: 'row' },
    h('button', { class: 'btn small', onclick: () => { if (!state.locked) { state.path.pop(); draw(); } } }, 'Undo'),
    h('button', { class: 'btn small', onclick: () => { if (!state.locked) { state.path = []; draw(); } } }, 'Clear'));
  App.append(box, pathBox, pool, tools);
  draw();
  state.draw = draw;
  return state;
};

App.exercise = {
  /** Click a statement, then the bucket it belongs to. Click a placed statement to send it back. */
  sort(ex, box) {
    const h = App.h;
    const items = App.shuffle(ex.items.map((it, i) => ({ ...it, i })));
    const place = {};
    let picked = null, locked = false;
    const pool = h('div', { class: 'chips' }), buckets = h('div', { class: 'buckets' });
    const chip = (it, onclick) => h('button', { class: `chip ${it.mark || (picked === it.i ? 'sel' : '')}`, onclick },
      it.text, it.mark === 'bad' && h('span', { class: 'small' }, ` (belongs in ${it.bucket})`));
    const draw = () => {
      App.fill(pool, items.filter(it => !(it.i in place)).map(it => chip(it, () => { if (!locked) { picked = it.i; draw(); } })));
      App.fill(buckets, ex.buckets.map(b => h('div', { class: 'bucket', onclick: () => { if (picked !== null && !locked) { place[picked] = b; picked = null; draw(); } } },
        h('h4', null, b),
        items.filter(it => place[it.i] === b).map(it => chip(it, e => { e.stopPropagation(); if (!locked) { delete place[it.i]; draw(); } })))));
    };
    App.append(box, h('p', { class: 'muted small' }, 'Click a statement, then click the box where it belongs.'), pool, buckets);
    draw();
    return {
      check() {
        locked = true;
        items.forEach(it => { it.mark = place[it.i] === it.bucket ? 'ok' : 'bad'; });
        draw();
        return items.filter(it => it.mark === 'ok').length / items.length;
      },
    };
  },

  /** Choose a word for each gap in the text. */
  blanks(ex, box) {
    const h = App.h;
    const selects = ex.blanks.map(b => h('select', { class: 'blank' },
      h('option', { value: '' }, 'choose...'), App.shuffle(b.options).map(o => h('option', { value: o }, o))));
    const notes = ex.blanks.map(() => h('span', { class: 'small' }));
    const parts = ex.text.split(/\{\{(\d+)\}\}/);
    App.append(box, h('p', { class: 'blanks-text' }, parts.map((part, i) => (i % 2 ? [selects[Number(part) - 1], notes[Number(part) - 1]] : App.rich(part)))));
    return {
      check() {
        let right = 0;
        ex.blanks.forEach((b, i) => {
          const ok = selects[i].value === b.answer;
          right += ok;
          selects[i].classList.add(ok ? 'ok' : 'bad');
          selects[i].disabled = true;
          if (!ok) notes[i].textContent = ` (${b.answer})`;
        });
        return right / ex.blanks.length;
      },
    };
  },

  /** Click the components in the order the request passes through them. */
  trace(ex, box) {
    const h = App.h;
    const tiles = App.shuffle([...ex.nodes, ...(ex.distractors || [])]);
    let marks = null;
    if (ex.scenario) App.append(box, h('p', null, App.rich(ex.scenario)));
    const st = App.sequencePicker(box, tiles, 'Click the components in the order the request travels.',
      path => h('div', { class: 'dg' }, App.flowRow(path.map((t, k) => ({ label: tiles[t], cls: marks ? marks[k] : '' })))));
    return {
      check() {
        st.locked = true;
        marks = st.path.map((t, k) => (tiles[t] === ex.nodes[k] ? 'ok' : 'bad'));
        st.draw();
        const score = marks.filter(m => m === 'ok').length / ex.nodes.length;
        if (score < 1) App.append(box, h('div', { class: 'dg' }, h('div', { class: 'dg-title' }, 'Correct path'), App.flowRow(ex.nodes.map(n => ({ label: n, cls: 'ok' })))));
        return score;
      },
    };
  },

  /** Click a component in the pool, then the empty box where it goes. Click a filled box to empty it. */
  build(ex, box) {
    const h = App.h;
    const pool = App.shuffle(ex.pool.map((text, i) => ({ text, i })));
    const filled = ex.slots.map(() => null);
    let picked = null, marks = null;
    const diagram = h('div', { class: 'dg' }), chips = h('div', { class: 'chips' });
    const draw = () => {
      App.fill(diagram, App.flowRow(ex.slots.map((s, k) => ({
        cap: s.label,
        label: filled[k] === null ? 'Click to place' : ex.pool[filled[k]],
        cls: `slot ${filled[k] === null ? '' : 'filled'} ${marks ? marks[k] : ''}`,
        note: marks && marks[k] === 'bad' ? `Correct: ${s.answer}` : '',
        onclick: () => {
          if (marks) return;
          if (picked !== null) { filled[k] = picked; picked = null; } else filled[k] = null;
          draw();
        },
      }))));
      App.fill(chips, pool.filter(p => !filled.includes(p.i)).map(p => h('button', {
        class: `chip ${picked === p.i ? 'sel' : ''}`,
        onclick: () => { if (!marks) { picked = p.i; draw(); } },
      }, p.text)));
    };
    App.append(box, h('p', { class: 'muted small' }, 'Click a component, then click the empty box where it belongs. Not every component is used.'), diagram, chips);
    draw();
    return {
      check() {
        marks = ex.slots.map((s, k) => (filled[k] !== null && ex.pool[filled[k]] === s.answer ? 'ok' : 'bad'));
        draw();
        return marks.filter(m => m === 'ok').length / ex.slots.length;
      },
    };
  },

  /** Click the one step that is wrong. */
  flaw(ex, box) {
    const h = App.h;
    let pick = null, locked = false;
    const list = h('ol', { class: 'seq pickable' });
    const draw = () => App.fill(list, ex.steps.map((s, i) => h('li', {
      class: locked ? (i === ex.flawIndex ? 'ok' : i === pick ? 'bad' : '') : pick === i ? 'sel' : '',
      onclick: () => { if (!locked) { pick = i; draw(); } },
    }, App.rich(s), locked && i === ex.flawIndex && h('strong', null, ' (this is the flaw)'))));
    App.append(box, h('p', { class: 'muted small' }, 'Click the step that contains the mistake.'), list);
    draw();
    return {
      check() {
        locked = true;
        draw();
        return pick === ex.flawIndex ? 1 : 0;
      },
    };
  },

  /** Click the steps in the correct order. */
  order(ex, box) {
    const h = App.h;
    const tiles = App.shuffle(ex.steps);
    let marks = null;
    const st = App.sequencePicker(box, tiles, 'Click the steps in the order they happen.',
      path => h('ol', { class: 'seq' }, path.map((t, k) => h('li', { class: marks ? marks[k] : '' }, tiles[t]))));
    return {
      check() {
        st.locked = true;
        marks = st.path.map((t, k) => (tiles[t] === ex.steps[k] ? 'ok' : 'bad'));
        st.draw();
        const score = marks.filter(m => m === 'ok').length / ex.steps.length;
        if (score < 1) App.append(box, h('div', { class: 'dg' }, h('div', { class: 'dg-title' }, 'Correct order'), h('ol', { class: 'seq' }, ex.steps.map(s => h('li', { class: 'ok' }, s)))));
        return score;
      },
    };
  },

  /** Pick the component that fills the missing box. */
  complete(ex, box) {
    const h = App.h;
    const options = App.shuffle(ex.options);
    let choice = null, mark = null;
    const diagram = h('div', { class: 'dg' }), chips = h('div', { class: 'chips' });
    const draw = () => {
      App.fill(diagram, App.flowRow(ex.nodes.map(n => (n === '?'
        ? { label: choice || '?', cls: `slot ${choice ? 'filled' : ''} ${mark || ''}`, note: mark === 'bad' ? `Correct: ${ex.answer}` : '' }
        : { label: n }))));
      App.fill(chips, options.map(o => h('button', {
        class: `chip ${choice === o ? 'sel' : ''}`,
        onclick: () => { if (!mark) { choice = o; draw(); } },
      }, o)));
    };
    App.append(box, h('p', { class: 'muted small' }, 'Click the component that belongs in the box marked "?".'), diagram, chips);
    draw();
    return {
      check() {
        mark = choice === ex.answer ? 'ok' : 'bad';
        draw();
        return mark === 'ok' ? 1 : 0;
      },
    };
  },

  /** Select every service that meets the requirement. */
  pick(ex, box) {
    const h = App.h;
    const order = App.shuffle([...ex.options.keys()]);
    const sel = new Set();
    let locked = false;
    const chips = h('div', { class: 'chips' });
    const cls = i => {
      if (!locked) return sel.has(i) ? 'sel' : '';
      if (ex.answer.includes(i)) return sel.has(i) ? 'ok' : 'missed';
      return sel.has(i) ? 'bad' : '';
    };
    const draw = () => App.fill(chips, order.map(i => h('button', {
      class: `chip ${cls(i)}`,
      onclick: () => { if (!locked) { sel.has(i) ? sel.delete(i) : sel.add(i); draw(); } },
    }, ex.options[i])));
    App.append(box,
      ex.requirement && h('p', null, App.rich(ex.requirement)),
      h('p', { class: 'muted small' }, `Select ${ex.answer.length}.`), chips);
    draw();
    return {
      check() {
        locked = true;
        draw();
        const hits = ex.answer.filter(i => sel.has(i)).length;
        return Math.max(0, (hits - (sel.size - hits)) / ex.answer.length);
      },
    };
  },
};
