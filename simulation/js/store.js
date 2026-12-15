/* Progress persistence in localStorage, one save per certification, with JSON export and import. */
App.store = {
  CERT_KEY: 'examSim.cert',
  ROLE_KEY: 'examSim.role',
  cert: null,
  data: null,

  /** Storage key of the selected certification's progress. */
  key() { return `examSim.${this.cert}`; },

  blank() {
    return {
      version: 1,
      answers: [],
      missed: {},
      sessions: [],
      activeExam: null,
      lessons: {},
      explainers: {},
      projects: {},
      labs: {},
      labRun: null,
      labRuns: [],
      code: {},
      activeCode: null,
      prep: {},
      plan: { examDate: null, daily: 30, done: {} },
    };
  },

  load() {
    this.moveOldSave();
    this.cert = localStorage.getItem(this.CERT_KEY);
    const raw = localStorage.getItem(this.key());
    this.data = raw ? Object.assign(this.blank(), JSON.parse(raw)) : this.blank();
  },

  /** One-time move of the single MLA-C02 save from before certifications had their own; the old save is kept as a backup. */
  moveOldSave() {
    const old = localStorage.getItem('mlaSim.v1');
    if (!old || localStorage.getItem('examSim.mla-c02')) return;
    localStorage.setItem('examSim.mla-c02', old);
    if (JSON.parse(old).cert) localStorage.setItem(this.CERT_KEY, 'mla-c02');
  },

  /** Fill keys this browser lacks from progress.db, then send the browser's keys that the database lacks or holds differently. */
  pull(saved) {
    for (const [k, v] of Object.entries(saved)) if (localStorage.getItem(k) == null) localStorage.setItem(k, v);
    for (const k of Object.keys(localStorage)) {
      if (k.startsWith('examSim.') && saved[k] !== localStorage.getItem(k)) this.send(k, localStorage.getItem(k));
    }
  },

  /** Write one key to progress.db (null deletes it). Writes run in order and survive a page reload. Offline pages keep progress in the browser only. */
  send(key, value) {
    if (App.offline) return;
    const opts = value == null ? { method: 'DELETE' } : { method: 'PUT', body: value };
    opts.keepalive = (value || '').length < 60000;
    this.queue = (this.queue || Promise.resolve())
      .then(() => fetch(`/api/progress/${encodeURIComponent(key)}`, opts))
      .catch(e => console.error('Progress not saved to the database:', e));
  },

  /** Select a certification, or none with null. */
  choose(id) {
    if (id) localStorage.setItem(this.CERT_KEY, id);
    else localStorage.removeItem(this.CERT_KEY);
    this.send(this.CERT_KEY, id || null);
  },

  /** Storage key of a cloud's role; AWS keeps the key from before there were other clouds. */
  roleKey(cloud) { return cloud === 'aws' ? this.ROLE_KEY : `${this.ROLE_KEY}.${cloud}`; },

  /** The chosen job role id of a cloud, shared by its credentials. */
  role(cloud) { return localStorage.getItem(this.roleKey(cloud)); },

  chooseRole(cloud, id) {
    localStorage.setItem(this.roleKey(cloud), id);
    this.send(this.roleKey(cloud), id);
  },

  save() {
    const value = JSON.stringify(this.data);
    localStorage.setItem(this.key(), value);
    this.send(this.key(), value);
  },

  /** Record one answered question and update the missed queue. */
  record(q, sel, ok, mode, sec) {
    this.data.answers.push({ q: q.id, ok, mode, sel, sec: Math.round(sec || 0), t: Date.now() });
    if (ok) delete this.data.missed[q.id];
    else this.data.missed[q.id] = Date.now();
  },

  exportFile() {
    const blob = new Blob([JSON.stringify(this.data, null, 1)], { type: 'application/json' });
    const a = App.h('a', { href: URL.createObjectURL(blob), download: `${this.cert}-progress-${App.today()}.json` });
    a.click();
    URL.revokeObjectURL(a.href);
  },

  async importFile(file) {
    this.data = Object.assign(this.blank(), JSON.parse(await file.text()));
    this.save();
  },

  reset() {
    this.data = this.blank();
    this.save();
  },
};
