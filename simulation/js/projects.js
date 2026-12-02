/* Projects: cloud solutions told in 7 isometric scenes (scenario to recap). */
App.views.projects = function (el, params) {
  const p = App.projects.find(x => x.id === params[0]);
  if (!p) return App.projectIndex(el);
  App.projectPage(el, p, Number(params[1]) || 1);
};

App.SCENE_LABELS = { scenario: 'Scenario', what: 'What it is', how: 'How it works', action: 'In action', features: 'Key features', when: 'When to use', recap: 'Recap' };

/** Progress label for cards. */
App.projectStatus = function (p) {
  const s = App.store.data.projects[p.id];
  if (!s) return 'Not started';
  return s.done ? 'Done' : `Scene ${s.maxScene} of ${p.scenes.length}`;
};

/** Bank questions on the skills this project teaches. */
App.projectQuestions = p => App.filterQuestions({}).filter(q => p.skills.includes(q.skill));

/** Start a 5-question check on the project's skills. */
App.projectCheck = p => App.startPractice(App.projectQuestions(p), 'practice', 5);

/** Your accuracy on the project's skills, as text for its card; empty until you answer one. */
App.projectScore = function (p) {
  const by = App.stats.group(App.stats.answers(), q => q.skill);
  const n = p.skills.reduce((t, s) => t + (by[s]?.n || 0), 0), c = p.skills.reduce((t, s) => t + (by[s]?.c || 0), 0);
  return n ? `Questions ${App.pct(c, n)}% (${c}/${n})` : '';
};


/** Built projects and planned stubs, sorted by track then tag number. */
App.allProjects = () => [...App.projects, ...App.projectStubs.map(s => ({ ...s, planned: true }))]
  .sort((a, b) => a.track.localeCompare(b.track) || parseInt(a.tag.split(' ')[1], 10) - parseInt(b.tag.split(' ')[1], 10));

/** Icon ids for a card: a stub lists them, a built project takes them from its blocks. */
const cardIcons = p => (p.planned ? p.icons : [...new Set(p.nodes.map(App.nodeIcon).filter(Boolean))]).slice(0, 5);

function iconRow(p) {
  return App.h('div', { class: 'pj-icons' }, cardIcons(p).map(id =>
    App.h('img', { src: App.iconUrl(id), alt: App.productIcons[id].name, title: App.productIcons[id].name, width: 28, height: 28 })));
}

function projectCard(p) {
  const h = App.h;
  if (p.planned) {
    return h('div', { class: 'card xp-card planned' },
      h('div', { class: 'row small' }, h('span', { class: 'badge' }, p.tag), h('span', { class: 'muted' }, App.guide.tracks[p.track])),
      iconRow(p),
      h('h3', null, p.title),
      h('div', { class: 'row small' },
        h('span', { class: 'badge' }, 'Planned'),
        p.skills.map(s => h('span', { class: 'badge', title: App.skills[s].text }, `Skill ${s}`))));
  }
  return h('a', { class: 'card link xp-card', href: `#/projects/${p.id}` },
    h('div', { class: 'row small' }, h('span', { class: 'badge' }, p.tag), h('span', { class: 'muted' }, App.guide.tracks[p.track])),
    iconRow(p),
    h('h3', null, p.title),
    h('p', { class: 'muted small' }, p.subtitle),
    h('div', { class: 'row small' },
      h('span', { class: 'badge' }, p.level),
      h('span', { class: 'badge' }, `${p.minutes} min`),
      h('span', { class: 'muted' }, App.projectStatus(p)),
      h('span', { class: 'muted' }, App.projectScore(p))),
    h('span', { class: 'btn primary small' }, 'Start project'));
}

App.projectIndex = function (el) {
  const h = App.h;
  const f = { track: '', planned: true };
  const all = App.allProjects();
  const done = App.projects.filter(p => App.store.data.projects[p.id]?.done).length;
  const filters = h('div', { class: 'chips' });
  const results = h('div');
  const chip = (label, on, onclick) => h('button', { class: `chip${on ? ' sel' : ''}`, 'aria-pressed': String(on), onclick }, label);
  const update = () => {
    App.fill(filters,
      chip('All tracks', !f.track, () => { f.track = ''; update(); }),
      Object.entries(App.guide.tracks).map(([k, name]) => chip(name, f.track === k, () => { f.track = k; update(); })),
      chip('Show planned', f.planned, () => { f.planned = !f.planned; update(); }));
    const list = all.filter(p => (!f.track || p.track === f.track) && (f.planned || !p.planned));
    App.fill(results, App.guide.domains.map(d => {
      const inDomain = list.filter(p => p.domain === d.id);
      return inDomain.length > 0 && h('section', null,
        h('h2', { class: 'domain-head' }, App.sprite(App.DOMAIN_SPRITES[d.id], 32, d.id), h('span', { class: `badge d${d.id}` }, `Domain ${d.id}`), d.name),
        h('div', { class: 'grid wide' }, inDomain.map(projectCard)));
    }));
  };
  App.append(el,
    h('h1', null, 'Projects'),
    h('p', { class: 'xp-lead' }, `Build a real ${App.cloud().name} solution scene by scene: the customer problem, the services that solve it, how requests flow through them, and when to choose this design.`),
    h('p', { class: 'muted small' }, `${App.projects.length} of ${all.length} projects ready, ${done} done. Together they cover all ${Object.keys(App.skills).length} exam skills.`),
    filters, results);
  update();
};

/** Save the furthest scene reached; the recap marks the project done. */
function saveProgress(p, n) {
  const s = (App.store.data.projects[p.id] ||= { maxScene: 0, done: false });
  s.maxScene = Math.max(s.maxScene, n);
  s.done = s.done || n === p.scenes.length;
  App.store.save();
}

const sceneHash = (p, n) => `#/projects/${p.id}/${n}`;

function projectHeader(p) {
  const h = App.h;
  return h('div', { class: 'pj-head' },
    h('div', null,
      h('div', { class: 'row small' }, h('a', { href: '#/projects' }, 'Projects'), h('span', { class: 'badge' }, p.tag), h('span', { class: 'muted' }, p.area)),
      h('h1', null, p.title),
      h('p', { class: 'pj-sub' }, p.subtitle)),
    h('div', { class: 'row small' }, h('span', { class: 'badge ok' }, p.level), h('span', { class: 'badge' }, `${p.minutes} min`)));
}

function sceneTop(p, scene, n) {
  const h = App.h;
  return h('div', { class: 'pj-top' },
    h('div', null,
      h('div', { class: 'row small' }, h('span', { class: 'pj-kind' }, App.SCENE_LABELS[scene.kind]), h('span', { class: 'muted' }, `Scene ${n} of ${p.scenes.length}`)),
      h('h2', { class: 'pj-title' }, scene.title)),
    h('div', { class: 'pj-chips' }, p.chips.map(c => h('div', { class: 'pj-chip' }, h('span', null, c.label), h('strong', null, c.value)))));
}

const FLOW_LABELS = { request: 'request', response: 'response', private: 'private traffic', retrieval: 'retrieval', ingest: 'ingestion', logs: 'logs and metrics', alert: 'alerts and rejects' };

/** Legend for the flow kinds animated in this scene. */
function legend(p, scene) {
  const h = App.h, kinds = [...new Set(p.flows.filter(f => scene.flows.includes(f.id)).map(f => f.kind))];
  return kinds.length > 0 && h('div', { class: 'pj-legend' }, kinds.map(k =>
    h('span', null, h('i', { style: `background:${App.iso.FLOW_COLORS[k]}` }), FLOW_LABELS[k])));
}

/** A card pinned next to a node, placed by the node's position in the SVG frame. */
function callout(p, c) {
  const h = App.h, n = p.nodes.find(x => x.id === c.node);
  const [vx, vy, vw, vh] = App.iso.frame(p), [x, y] = App.iso.pt(...n.at, 20);
  const side = c.side || (((x - vx) / vw) * 100 > 62 ? 'left' : 'right');
  // Anchor on the block's edge in diagram units, so the gap scales with the picture: icon top, below the labels, or beside the block.
  const [ax, ay] = { top: [x, y - 40], bottom: [x, y + 70], left: [x - 44, y], right: [x + 44, y] }[side];
  return h('div', { class: `pj-callout ${side}`, style: `left:${((ax - vx) / vw) * 100}%;top:${((ay - vy) / vh) * 100}%` },
    h('strong', null, c.title), h('ul', null, c.lines.map(l => h('li', null, App.rich(l)))));
}

function cheatSheet(p) {
  const h = App.h, w = Math.max(...p.cheat.map(([k]) => k.length));
  return h('div', { class: 'pj-cheat' }, h('strong', null, 'Cheat sheet'),
    h('pre', null, p.cheat.map(([k, v]) => `${k.padEnd(w)} : ${v}`).join('\n')));
}

/** Text alternative for the picture: what is shown and what moves. */
function sceneLabel(p, scene) {
  const shown = scene.show === 'all' ? p.nodes : p.nodes.filter(n => scene.show.includes(n.id));
  const moving = p.flows.filter(f => scene.flows.includes(f.id)).map(f => f.path.map(id => p.nodes.find(n => n.id === id).label).join(' to '));
  return `${scene.title}. Shows ${shown.map(n => n.label).join(', ')}.${moving.length ? ` Flows: ${moving.join('; ')}.` : ''}`;
}

/** What a block does, for the hover card: this scene's note, else the node's note, else the library summary. */
const hoverText = (p, scene, n) => scene.notes?.[n.id] || n.here || n.info || App.library[n.service]?.summary || n.sub;

/** Show a small card above a block while it is hovered or focused. */
function hoverCards(p, scene, svg, tip) {
  const h = App.h, [vx, vy, vw, vh] = App.iso.frame(p);
  const show = e => {
    const g = e.target.closest('.iso-node');
    if (!g || g.dataset.id === scene.callout?.node) return;
    const n = p.nodes.find(x => x.id === g.dataset.id), icon = App.nodeIcon(n), [x, y] = App.iso.pt(...n.at, 56);
    const top = ((y - vy) / vh) * 100;
    App.fill(tip,
      h('div', { class: 'pj-tip-head' }, icon && h('img', { src: App.iconUrl(icon), alt: '', width: 22, height: 22 }), h('strong', null, n.label)),
      h('p', null, App.rich(hoverText(p, scene, n))),
      h('span', { class: 'muted small' }, 'Click for details'));
    tip.className = `pj-tip ${top < 30 ? 'below' : ''}`;
    tip.style.left = `${((x - vx) / vw) * 100}%`;
    tip.style.top = `${top < 30 ? ((y + 100 - vy) / vh) * 100 : top}%`;
  };
  const hide = e => { if (!e.relatedTarget?.closest?.('.iso-node')) tip.className = 'pj-tip hidden'; };
  svg.addEventListener('mouseover', show);
  svg.addEventListener('focusin', show);
  svg.addEventListener('mouseout', hide);
  svg.addEventListener('focusout', hide);
}

function sceneCanvas(p, scene, onPick) {
  const h = App.h, svg = App.iso.render(p, scene, PLAYER.speed, PLAYER.picked);
  svg.setAttribute('aria-label', sceneLabel(p, scene));
  const pick = e => { const g = e.target.closest('.iso-node'); if (g) onPick(g.dataset.id); };
  svg.addEventListener('click', pick);
  svg.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(e); } });
  const tip = h('div', { class: 'pj-tip hidden', role: 'tooltip' });
  hoverCards(p, scene, svg, tip);
  return h('div', { class: 'pj-canvas' }, svg, tip,
    scene.notes && h('p', { class: 'pj-hint' }, 'Hover a highlighted block to see what it does here.'),
    scene.callout && callout(p, scene.callout),
    scene.kind === 'recap' && cheatSheet(p),
    legend(p, scene));
}

/** The node's role in this project: what it does, step by step, its options and a Python example. */
function projectPart(n) {
  const h = App.h, here = n.here || n.info;
  return [
    here && h('section', null, h('h4', null, 'In this project'), h('p', null, App.rich(here))),
    n.steps && h('section', null, h('h4', null, 'How it works here'), h('ol', null, n.steps.map(t => h('li', null, App.rich(t))))),
    n.options && h('section', null, h('h4', null, n.options.title),
      h('ul', { class: 'pj-options' }, n.options.items.map(([name, note]) => h('li', null, h('strong', null, name), ' ', App.rich(note))))),
    n.code && h('section', null, h('h4', null, `Python: ${n.code.title}`), h('pre', { class: 'pj-code' }, h('code', null, App.highlightPython(n.code.src)))),
  ];
}

/** Side panel for the picked block: its role in the project, then its library entry. */
function nodePanel(p, id, onClose) {
  const h = App.h, n = p.nodes.find(x => x.id === id), e = App.library[n.service];
  const icon = App.nodeIcon(n), meta = icon && App.productIcons[icon];
  const list = (title, items) => items && h('section', null, h('h4', null, title), h('ul', null, items.map(t => h('li', null, App.rich(t)))));
  return h('aside', { class: 'pj-panel', 'aria-label': `${n.label} details` },
    meta && h('div', { class: 'pj-logo', style: `--cat:${meta.color}` },
      h('img', { src: App.iconUrl(icon), alt: `${meta.name} icon`, width: 56, height: 56 }),
      h('div', null, h('span', null, meta.category), h('small', null, `Icon: ${meta.name}`))),
    h('div', { class: 'pj-panel-head' },
      h('div', null,
        !meta && h('span', { class: 'badge' }, e ? e.category : 'In this project'),
        h('h3', null, e ? e.name : n.label),
        h('p', { class: 'muted small' }, `In this project: ${n.label}, ${n.sub}`)),
      h('button', { class: 'btn small', onclick: onClose, 'aria-label': 'Close details' }, 'Close')),
    projectPart(n),
    list('Why it fits here', n.fit || e?.useWhen),
    list('Use something else when', n.instead || e?.notWhen),
    e && [
      h('section', null, h('h4', null, 'What it is'), h('p', null, App.rich(e.summary))),
      list('Exam tips', e.examTips),
      h('div', { class: 'row' }, h('a', { class: 'btn small primary', href: `#/library/${e.id}` }, 'Open in library'),
        h('a', { class: 'btn small', href: e.docs, target: '_blank', rel: 'noopener' }, `${App.cloud().name} docs`)),
    ]);
}

function sceneText(scene) {
  const h = App.h;
  return h('div', { class: 'pj-text' },
    h('p', { class: 'pj-caption' }, App.rich(scene.caption)),
    scene.cards && h('div', { class: 'pj-cards' }, scene.cards.map(c => h('div', { class: 'pj-card' }, h('strong', null, c.title), h('p', null, App.rich(c.text))))));
}

function stepper(p, n) {
  const h = App.h, reached = App.store.data.projects[p.id]?.maxScene || 0;
  return h('ol', { class: 'pj-steps' }, p.scenes.map((s, i) => {
    const k = i + 1, open = k <= Math.max(reached, n) + 1;
    return h('li', { class: `${k === n ? 'now' : ''} ${k <= reached ? 'seen' : ''}` },
      h(open ? 'a' : 'span', { href: open && sceneHash(p, k), 'aria-current': k === n ? 'step' : null },
        h('span', { class: 'pj-dot' }, k), h('span', { class: 'pj-step-label' }, App.SCENE_LABELS[s.kind])));
  }));
}

/** Player settings kept while moving between scenes. */
const PLAYER = { guided: false, paused: false, cc: true, speed: 1, picked: null };

/** Reading time for a scene in guided mode: longer captions stay up longer. */
const readMs = scene => Math.min(20000, 4000 + scene.caption.length * 45);

function toggle(label, on, onclick, title) {
  return App.h('button', { class: `btn small pj-toggle ${on ? 'on' : ''}`, 'aria-pressed': String(on), title, onclick }, label);
}

/** Guided-mode countdown: a ring that empties until the next scene, with pause and resume. */
function clock(p, n, onToggle) {
  const h = App.h, next = App.SCENE_LABELS[p.scenes[n].kind];
  return h('div', { class: 'pj-clock', role: 'timer', 'aria-live': 'off' },
    h('div', { class: 'pj-clock-ring' }, h('span', { class: 'pj-clock-s' }, '')),
    h('div', null, h('span', { class: 'muted small' }, PLAYER.paused ? 'Paused · next' : 'Next scene'), h('strong', null, next)),
    h('button', { class: 'btn small', onclick: onToggle }, PLAYER.paused ? 'Resume' : 'Pause'));
}

function bottomBar(p, scene, n, ctl) {
  const h = App.h, last = p.scenes.length;
  return h('div', { class: 'pj-bar' },
    h('a', { class: `btn small ${n === 1 ? 'disabled' : ''}`, href: n > 1 ? sceneHash(p, n - 1) : null }, 'Back'),
    h('span', { class: 'muted small' }, `Scene ${n} of ${last} · `, h('strong', null, App.SCENE_LABELS[scene.kind])),
    h('span', { class: 'pj-spacer' }),
    toggle('Guided mode', PLAYER.guided, ctl.guided, 'Play the scenes in order'),
    toggle('CC', PLAYER.cc, ctl.cc, 'Show captions'),
    h('button', { class: 'btn small', onclick: ctl.speed, title: 'Speed of the moving dots' }, `${PLAYER.speed}x`),
    h('button', { class: 'btn small', onclick: ctl.replay, title: 'Replay the animation' }, 'Replay'),
    h('button', { class: 'btn small', onclick: ctl.full, title: 'Full screen' }, 'Full screen'),
    n < last && h('a', { class: 'btn primary small', href: sceneHash(p, n + 1) }, 'Next'),
    n === last && App.projectQuestions(p).length > 0 && h('button', { class: 'btn primary small', onclick: () => App.projectCheck(p) }, 'Check yourself: 5 questions'),
    n === last && h('a', { class: 'btn small', href: '#/projects' }, 'Finish'));
}

App.projectPage = function (el, p, n) {
  const h = App.h, scene = p.scenes[n - 1] || p.scenes[0], last = p.scenes.length;
  saveProgress(p, n);
  const total = readMs(scene);
  let remaining = total, started = 0, timer = null, tick = null;
  const left = () => remaining - (started ? performance.now() - started : 0);
  const stop = () => { remaining = left(); started = 0; clearTimeout(timer); clearInterval(tick); };
  const paintClock = () => {
    const c = stage.querySelector('.pj-clock');
    if (!c) return;
    const ms = Math.max(0, left());
    c.querySelector('.pj-clock-s').textContent = `${Math.ceil(ms / 1000)}s`;
    c.querySelector('.pj-clock-ring').style.setProperty('--p', `${(ms / total) * 100}%`);
  };
  const schedule = () => {
    stop();
    if (PLAYER.guided && !PLAYER.paused && n < last) {
      started = performance.now();
      timer = setTimeout(() => App.go(sceneHash(p, n + 1)), remaining);
      tick = setInterval(paintClock, 200);
    }
    paintClock();
  };
  const redraw = () => { const s = buildStage(); stage.replaceWith(s); stage = s; schedule(); };
  const onPick = id => { PLAYER.picked = PLAYER.picked === id ? null : id; PLAYER.guided = false; redraw(); };
  const togglePause = () => { stop(); PLAYER.paused = !PLAYER.paused; redraw(); };
  const ctl = {
    guided: () => { PLAYER.guided = !PLAYER.guided; PLAYER.paused = false; if (PLAYER.guided && n === last) return App.go(sceneHash(p, 1)); redraw(); },
    cc: () => { PLAYER.cc = !PLAYER.cc; redraw(); },
    speed: () => { PLAYER.speed = PLAYER.speed === 1 ? 2 : 1; redraw(); },
    replay: () => stage.querySelector('.pj-canvas').replaceWith(sceneCanvas(p, scene, onPick)),
    full: () => (document.fullscreenElement ? document.exitFullscreen() : el.requestFullscreen()),
  };
  const onKey = e => {
    if (e.target.closest('input, textarea, select')) return;
    if (e.key === 'ArrowRight' && n < last) App.go(sceneHash(p, n + 1));
    if (e.key === 'ArrowLeft' && n > 1) App.go(sceneHash(p, n - 1));
  };
  document.addEventListener('keydown', onKey);
  el.classList.add('wide');
  App.cleanup = () => { el.classList.remove('wide'); document.removeEventListener('keydown', onKey); stop(); };
  if (PLAYER.picked && !p.nodes.some(x => x.id === PLAYER.picked)) PLAYER.picked = null;
  const buildStage = () => h('div', { class: `card pj-stage ${PLAYER.cc ? '' : 'cc-off'}` },
    sceneTop(p, scene, n),
    h('div', { class: `pj-body ${PLAYER.picked ? 'has-panel' : ''}` },
      PLAYER.guided && n < last && clock(p, n, togglePause),
      sceneCanvas(p, scene, onPick),
      PLAYER.picked && nodePanel(p, PLAYER.picked, () => onPick(PLAYER.picked))),
    sceneText(scene),
    stepper(p, n),
    bottomBar(p, scene, n, ctl));
  let stage = buildStage();
  App.append(el, projectHeader(p), stage);
  schedule();
};
