/* Minimal Python syntax coloring for code samples: comments, strings, keywords, numbers, calls and keyword arguments. */
(function () {
  const KEYWORDS = 'import|from|as|def|return|if|elif|else|for|in|while|try|except|finally|with|class|lambda|and|or|not|is|pass|raise|yield|await|async|None|True|False';
  const TOKEN = new RegExp([
    '(?<com>#[^\\n]*)',
    '(?<str>[rbf]?(?:"""[\\s\\S]*?"""|\'\'\'[\\s\\S]*?\'\'\'|"(?:\\\\.|[^"\\\\\\n])*"|\'(?:\\\\.|[^\'\\\\\\n])*\'))',
    `(?<kw>\\b(?:${KEYWORDS})\\b)`,
    '(?<num>\\b\\d[\\d_]*(?:\\.\\d+)?\\b)',
    '(?<arg>(?<=[(,]\\s*)[A-Za-z_]\\w*(?=\\s*=[^=]))',
    '(?<fn>\\b[A-Za-z_]\\w*(?=\\())',
  ].join('|'), 'g');

  /** Python source to a list of text nodes and colored spans. */
  App.highlightPython = function (src) {
    const out = [];
    let last = 0;
    for (const m of src.matchAll(TOKEN)) {
      if (m.index > last) out.push(document.createTextNode(src.slice(last, m.index)));
      const kind = Object.keys(m.groups).find(k => m.groups[k] !== undefined);
      out.push(App.h('span', { class: `py-${kind}` }, m[0]));
      last = m.index + m[0].length;
    }
    out.push(document.createTextNode(src.slice(last)));
    return out;
  };
})();
