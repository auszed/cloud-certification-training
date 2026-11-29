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

  /** Select a certification, or none with null. */
  choose(id) {
    if (id) localStorage.setItem(this.CERT_KEY, id);
    else localStorage.removeItem(this.CERT_KEY);
  },

  /** The chosen job role id, shared by all credentials. */
  role() { return localStorage.getItem(this.ROLE_KEY); },

  chooseRole(id) { localStorage.setItem(this.ROLE_KEY, id); },

  save() {
    localStorage.setItem(this.key(), JSON.stringify(this.data));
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
