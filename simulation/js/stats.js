/* Progress statistics: accuracy groups, pass probability, levels, weak areas, and tips. */
App.stats = {
  PASS_UNLOCK: 100,
  LEVELS: [
    { name: 'Novice', min: 0 },
    { name: 'Learner', min: 300 },
    { name: 'Practitioner', min: 1000 },
    { name: 'Specialist', min: 2500 },
    { name: 'Expert', min: 5000 },
  ],

  /** Recorded answers for questions that still exist, optionally for one mode. */
  answers(mode) {
    return App.store.data.answers.filter(a => App.byId[a.q] && (!mode || a.mode === mode));
  },

  /** Group answers as {key: {c, n}} by keyFn(question). */
  group(answers, keyFn) {
    const out = {};
    for (const a of answers) {
      const k = keyFn(App.byId[a.q]);
      out[k] = out[k] || { c: 0, n: 0 };
      out[k].n++;
      if (a.ok) out[k].c++;
    }
    return out;
  },

  /** Estimated chance to pass: P(enough scored questions right, see App.passNeed) from recent exam answers. */
  passProbability() {
    const exam = this.answers('exam');
    if (exam.length < this.PASS_UNLOCK) return { locked: true, need: this.PASS_UNLOCK - exam.length };
    const byDomain = this.group(exam.slice(-300), q => q.domain);
    const p = App.guide.domains.reduce((s, d) => {
      const g = byDomain[d.id] || { c: 0, n: 0 };
      return s + (d.weight / 100) * ((g.c + 1) / (g.n + 2));
    }, 0);
    return { locked: false, p, prob: this.binomTail(App.passNeed().scored, App.passNeed().need, p) };
  },

  /** P(X >= k) for X ~ Binomial(n, p). */
  binomTail(n, k, p) {
    let term = Math.pow(1 - p, n), sum = 0;
    for (let i = 0; i <= n; i++) {
      if (i >= k) sum += term;
      term *= ((n - i) / (i + 1)) * (p / (1 - p));
    }
    return Math.min(1, sum);
  },

  xp() {
    const answers = this.answers();
    const fromAnswers = answers.reduce((s, a) => s + (a.ok ? 10 : 2), 0);
    const fromLessons = Object.values(App.store.data.lessons).reduce((s, l) => s + Math.round(l.best / 2), 0);
    return fromAnswers + fromLessons;
  },

  level(xp) {
    const idx = this.LEVELS.filter(l => xp >= l.min).length - 1;
    const next = this.LEVELS[idx + 1];
    return { idx, name: this.LEVELS[idx].name, min: this.LEVELS[idx].min, next };
  },

  /** Domains under 70% with at least 10 answers, weakest first. */
  weakDomains() {
    const g = this.group(this.answers(), q => q.domain);
    return App.guide.domains
      .filter(d => g[d.id] && g[d.id].n >= 10 && g[d.id].c / g[d.id].n < 0.7)
      .sort((a, b) => g[a.id].c / g[a.id].n - g[b.id].c / g[b.id].n);
  },

  /** Skills missed in the most recent answers, most missed first. */
  recentMissedSkills(window = 150) {
    return this.answers().slice(-window).filter(a => !a.ok).map(a => App.byId[a.q].skill);
  },

  /** Rule-based study tips from the results so far. */
  tips() {
    const tips = [], all = this.answers(), sessions = App.store.data.sessions;
    const acc = list => (list.length ? list.filter(a => a.ok).length / list.length : 0);
    const pctOf = x => `${Math.round(x * 100)}%`;
    if (!sessions.length) tips.push('Take a full Standard exam to get a baseline. Pass probability unlocks after 100 exam questions.');
    const last = sessions[sessions.length - 1];
    const real = App.guide.formats?.standard, pace = real && (real.minutes * 60) / real.questions;
    if (last && last.seconds / last.total > pace) {
      tips.push(`Your pace in the last exam was ${App.fmtTime(last.seconds / last.total)} per question. The exam gives you ${App.fmtTime(pace)} (${real.minutes} minutes for ${real.questions}). Flag hard questions and come back to them.`);
    }
    const multi = all.filter(a => App.byId[a.q].type === 'multi'), single = all.filter(a => App.byId[a.q].type === 'single');
    if (multi.length >= 10 && acc(multi) < acc(single) - 0.15) {
      tips.push(`Multiple-response accuracy is ${pctOf(acc(multi))} against ${pctOf(acc(single))} for single answer. Check the "(Select TWO.)" count and judge each option on its own.`);
    }
    const byDomain = this.group(all, q => q.domain);
    const lastSeen = {};
    all.forEach(a => { lastSeen[App.byId[a.q].domain] = a.t; });
    for (const d of App.guide.domains) {
      const g = byDomain[d.id];
      if (g && g.n >= 10 && g.c / g.n < 0.6) tips.push(`Domain ${d.id} (${d.name}) is at ${pctOf(g.c / g.n)}. Open a recommended lesson, then practice that domain.`);
      if (all.length >= 30 && (!lastSeen[d.id] || Date.now() - lastSeen[d.id] > 7 * 86400000)) tips.push(`You have not practiced Domain ${d.id} in the last 7 days.`);
    }
    const fresh = all.filter(a => App.byId[a.q].isNew);
    if (fresh.length >= 10 && acc(fresh) < acc(all) - 0.1) {
      tips.push(`Skills new in ${App.guide.code} are at ${pctOf(acc(fresh))}, below your overall ${pctOf(acc(all))}. Use the "${App.newLabel()} skills only" practice filter.`);
    }
    const missed = Object.keys(App.store.data.missed).length;
    if (missed > 30) tips.push(`You have ${missed} missed questions waiting. Clear some of them before you take new ones.`);
    const pass = this.passProbability();
    const recent = sessions.slice(-2);
    if (!pass.locked && pass.prob >= 0.8 && recent.length === 2 && recent.every(s => App.scaledScore(s.correct / s.total) >= App.guide.scale.pass)) {
      tips.push(`You look ready. Before you book, ${App.cloud().practice} to confirm.`);
    }
    return tips;
  },
};
