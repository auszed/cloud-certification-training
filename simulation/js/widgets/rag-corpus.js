/*
 * Running example for the RAG explainer: a bike-parts shop's three policy files.
 * Each section lists the token count of its sentences and a position on the 2D meaning map (0-1).
 */
App.ragCorpus = {
  HEADING_TOKENS: 4,
  docs: [
    {
      id: 'returns', file: 'returns.pdf', color: 'd1',
      sections: [
        { title: 'Return window', pos: [0.23, 0.29], tokens: [24, 31, 19, 27, 22, 25], text: 'Unused parts can be returned within 30 days of delivery for a full refund.' },
        { title: 'Item condition', pos: [0.38, 0.55], tokens: [28, 17, 33, 21, 26], text: 'Parts must be unused and in the original packaging. Installed or worn parts cannot be returned.' },
        { title: 'Windows by category', pos: [0.09, 0.57], tokens: [62], text: 'Chains and cassettes: 30 days. Wheels: 60 days. Custom wheel builds: no returns.' },
        { title: 'Refunds', pos: [0.51, 0.22], tokens: [26, 19, 30, 24, 16, 28], text: 'Refunds go to the original payment method within 5 business days after inspection.' },
        { title: 'Exchanges', pos: [0.31, 0.1], tokens: [21, 28, 23, 25], text: 'A part can be exchanged for another size at no cost within the return window.' },
        { title: 'Damaged in transit', pos: [0.5, 0.55], tokens: [27, 22, 31, 18, 24], text: 'Report parts damaged in transit within 7 days, with photos, and a replacement ships for free.' },
        { title: 'Start a return', pos: [0.05, 0.22], tokens: [25, 30, 20, 26, 23], text: 'Start a return from the order page and print the prepaid label.' },
      ],
    },
    {
      id: 'warranty', file: 'warranty.pdf', color: 'd2',
      sections: [
        { title: 'Coverage', pos: [0.66, 0.7], tokens: [26, 22, 29, 24], text: 'Frames have a 5-year warranty against manufacturing defects.' },
        { title: 'Frame RX-200', pos: [0.84, 0.86], tokens: [23, 27, 19], text: 'Frame RX-200 has a lifetime warranty for the original owner.' },
        { title: 'Components', pos: [0.58, 0.88], tokens: [28, 24, 31, 20], text: 'Components have a 2-year warranty. Wear parts such as chains and brake pads are excluded.' },
        { title: 'Claims', pos: [0.9, 0.66], tokens: [25, 29, 22], text: 'File a claim with the order number, the frame serial number and photos.' },
        { title: 'Exclusions', pos: [0.72, 0.95], tokens: [27, 21, 30], text: 'Crash damage, improper installation and commercial use are not covered.' },
      ],
    },
    {
      id: 'shipping', file: 'shipping.pdf', color: 'd3',
      sections: [
        { title: 'Rates', pos: [0.66, 0.16], tokens: [22, 26, 19], text: 'Standard shipping is free on orders over $75.' },
        { title: 'Delivery times', pos: [0.8, 0.34], tokens: [27, 23, 25], text: 'Standard delivery takes 3 to 5 business days. Express takes 1 to 2.' },
        { title: 'International', pos: [0.92, 0.1], tokens: [24, 29, 21, 26], text: 'Orders ship to Canada and the EU. The customer pays import duties.' },
        { title: 'Tracking', pos: [0.7, 0.44], tokens: [21, 25], text: 'Every order gets a tracking link by email when it ships.' },
      ],
    },
  ],
  /**
   * Sample questions: a map position, exact terms for keyword search, reranker relevance by chunk id (others score 0.05),
   * the grounded answer with the chunk each sentence cites, and one made-up sentence that no source supports.
   */
  questions: [
    {
      label: 'Used chain', text: 'Can I return a used chain after 20 days?', pos: [0.15, 0.32], terms: ['chain'],
      rerank: { 'returns:1': 0.95, 'returns:2': 0.9, 'returns:0': 0.62, 'returns:6': 0.3, 'returns:4': 0.21 },
      answer: [
        { text: 'No. Parts must be unused and in the original packaging, so a used chain cannot be returned.', cite: 'returns:1' },
        { text: 'Unused chains and cassettes can be returned within 30 days.', cite: 'returns:2' },
      ],
      madeUp: 'Return shipping is always free.',
    },
    {
      label: 'RX-200 warranty', text: 'How long is the warranty on frame RX-200?', pos: [0.64, 0.78], terms: ['RX-200'],
      rerank: { 'warranty:1': 0.97, 'warranty:0': 0.58, 'warranty:2': 0.22, 'warranty:3': 0.17, 'warranty:4': 0.14 },
      answer: [
        { text: 'Frame RX-200 has a lifetime warranty for the original owner.', cite: 'warranty:1' },
        { text: 'Other frames have a 5-year warranty against manufacturing defects.', cite: 'warranty:0' },
      ],
      madeUp: 'The warranty also covers crash damage.',
    },
    {
      label: 'Ship to Canada', text: 'Do you ship to Canada?', pos: [0.88, 0.16], terms: ['Canada'],
      rerank: { 'shipping:2': 0.96, 'shipping:0': 0.31, 'shipping:1': 0.27, 'shipping:3': 0.12 },
      answer: [
        { text: 'Yes. Orders ship to Canada and the EU.', cite: 'shipping:2' },
        { text: 'The customer pays import duties.', cite: 'shipping:2' },
      ],
      madeUp: 'Delivery to Canada takes one day.',
    },
  ],
  /** A two-part question for query decomposition; parts index into questions. */
  compound: { text: 'Can I return a used chain, and how long is the RX-200 frame warranty?', parts: [0, 1] },
  /** Returns last month by part, in a Redshift table, with two plain-language questions and the SQL a knowledge base could generate. */
  returnsTable: {
    rows: [['chain', 14], ['tire', 9], ['brake pad', 6], ['cassette', 4]],
    questions: [
      { label: 'Most returned', text: 'Which part was returned most last month?', pick: [0],
        sql: "SELECT part, COUNT(*) AS returns FROM returns WHERE month = '2026-10' GROUP BY part ORDER BY returns DESC LIMIT 1;",
        answer: 'Chains: 14 returns last month.' },
      { label: 'Brake pads', text: 'How many brake pads were returned last month?', pick: [2],
        sql: "SELECT COUNT(*) FROM returns WHERE month = '2026-10' AND part = 'brake pad';",
        answer: '6 brake pads were returned last month.' },
    ],
  },
  /** GraphRAG example: entities linked to the chunks they were extracted from; the claim steps never mention RX-200. */
  graph: {
    question: 'My RX-200 frame cracked. What do I need to file a claim?',
    entities: [
      { id: 'RX-200', chunks: ['warranty:1'], to: 'FRAME' },
      { id: 'FRAME', chunks: ['warranty:1', 'warranty:0', 'warranty:3'], to: 'CLAIM' },
      { id: 'CLAIM', chunks: ['warranty:3'] },
    ],
    vector: ['warranty:1', 'warranty:0'],
    expanded: 'warranty:3',
  },
  cache: {},

  /** One retrieval chunk per section, with an id such as 'returns:1'. */
  sectionChunks() {
    return (this.cache.sections ||= this.docs.flatMap(d => d.sections.map((s, i) => ({ ...s, id: `${d.id}:${i}`, doc: d }))));
  },

  /**
   * Section chunks ranked for a query point, best first. Simplified scores: semantic similarity falls with map distance;
   * hybrid mixes in 1 for a chunk that contains an exact term; relevance is the reranker's score for the question.
   */
  rank(pos, q, hybrid) {
    return this.sectionChunks().map(c => {
      const semantic = Math.max(0, 1 - Math.hypot(c.pos[0] - pos[0], c.pos[1] - pos[1]) * 1.25);
      const keyword = q.terms.some(t => c.text.toLowerCase().includes(t.toLowerCase())) ? 1 : 0;
      return { c, keyword, score: hybrid ? 0.7 * semantic + 0.3 * keyword : semantic, relevance: q.rerank[c.id] ?? 0.05 };
    }).sort((a, b) => b.score - a.score);
  },

  /** What the knowledge base hands the FM for a sample question: the top candidates after reranking. */
  retrieved(q, k) {
    return this.rank(q.pos, q, false).slice(0, 6).sort((a, b) => b.relevance - a.relevance).slice(0, k).map(r => r.c);
  },

  /** Deterministic value in [0, 1) for an integer seed. */
  hash(i) {
    const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
    return x - Math.floor(x);
  },

  /** Headings and sentences in reading order: {tokens, sec, heading, cut}; cut is how much the topic changes after the unit. */
  units(doc) {
    return (this.cache[doc.id] ||= doc.sections.flatMap((s, sec) => [
      { tokens: this.HEADING_TOKENS, sec, heading: true },
      ...s.tokens.map(tokens => ({ tokens, sec, heading: false })),
    ]).map((u, i, all) => {
      const next = all[i + 1];
      const r = this.hash(i + doc.id.length * 31);
      return { ...u, cut: !next ? 0 : next.heading ? 0.75 + 0.2 * r : u.heading ? 0.05 : 0.1 + 0.4 * r };
    }));
  },

  /** Chunk a document. o: {strategy, size, overlap, threshold, parent, child}. Chunks are unit ranges {from, to}; children carry their parent index. */
  chunk(doc, o) {
    const u = this.units(doc);
    if (o.strategy === 'none') return [{ from: 0, to: u.length }];
    if (o.strategy === 'semantic') return this.semantic(u, o.size, o.threshold);
    if (o.strategy === 'hierarchical') {
      return this.pack(u, 0, u.length, o.parent, 0)
        .flatMap((p, parent) => this.pack(u, p.from, p.to, o.child, 0).map(c => ({ ...c, parent })));
    }
    return this.pack(u, 0, u.length, o.size, Math.round((o.size * o.overlap) / 100));
  },

  /** Pack whole units[from, to) into chunks of at most max tokens; each new chunk repeats up to ov tokens of the previous one. */
  pack(u, from, to, max, ov) {
    const out = [];
    let i = from;
    while (i < to) {
      const start = i;
      let t = 0;
      while (i < to && (i === start || t + u[i].tokens <= max)) t += u[i++].tokens;
      out.push({ from: start, to: i });
      if (i >= to) break;
      let back = i, o = 0;
      while (back - 1 > start && o + u[back - 1].tokens <= ov) o += u[--back].tokens;
      i = back;
    }
    return out;
  },

  /** Break where the topic change is above the threshold percentile of all changes, then cap each piece at max tokens. */
  semantic(u, max, threshold) {
    const cuts = u.slice(0, -1).map(x => x.cut).sort((a, b) => a - b);
    const limit = cuts[Math.max(0, Math.ceil((threshold / 100) * cuts.length) - 1)];
    const out = [];
    let from = 0;
    u.forEach((x, i) => {
      if (i < u.length - 1 && x.cut <= limit) return;
      out.push(...this.pack(u, from, i + 1, max, 0));
      from = i + 1;
    });
    return out;
  },

  tokens(doc, c) {
    return this.units(doc).slice(c.from, c.to).reduce((t, x) => t + x.tokens, 0);
  },

  /** Map position of a chunk: token-weighted mean of its sections' positions, nudged apart slightly. */
  pos(doc, c) {
    const u = this.units(doc).slice(c.from, c.to);
    const t = u.reduce((s, x) => s + x.tokens, 0);
    const avg = k => u.reduce((s, x) => s + doc.sections[x.sec].pos[k] * x.tokens, 0) / t;
    return [avg(0) + (this.hash(c.from + 7) - 0.5) * 0.05, avg(1) + (this.hash(c.from + 11) - 0.5) * 0.05];
  },
};
