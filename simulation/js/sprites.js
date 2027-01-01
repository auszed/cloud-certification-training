/*
 * Original 16x16 pixel sprites. One character per pixel: '.' transparent, k ink, w paper, s soft,
 * a accent, m muted, g ok, r bad, y warn, d the domain color passed to App.sprite.
 */
App.sprites = {
  crates: [
    '................',
    '.....kkkkkk.....',
    '.....kaaaak.....',
    '.....kassak.....',
    '.....kassak.....',
    '.....kaaaak.....',
    '.....kkkkkk.....',
    '..kkkkkkkkkkkk..',
    '..kaaaakkaaaak..',
    '..kassakkassak..',
    '..kassakkassak..',
    '..kaaaakkaaaak..',
    '..kkkkkkkkkkkk..',
    '.kmmmmmmmmmmmmk.',
    '.kkkkkkkkkkkkkk.',
    '................',
  ],
  tower: [
    '.......kk.......',
    '.......ak.......',
    '....kkkkkkkk....',
    '....kaaaaaak....',
    '....kawaawak....',
    '....kaaaaaak....',
    '..kkkawaawakkk..',
    '..kmkaaaaaakmk..',
    '..kmkawaawakmk..',
    '..kmkaaaaaakmk..',
    '..kmkawaawakmk..',
    '..kmkaaaaaakmk..',
    '..kmkaakkaakmk..',
    '..kmkaakkaakmk..',
    '.kkkkkkkkkkkkkk.',
    '................',
  ],
  planet: [
    '................',
    '.....kkkkkk.....',
    '...kkaaaaaakk...',
    '..kaassaaaaaak..',
    '..kassssaaaaak..',
    '.kaaassaaaaaaakk',
    '.kaaaaaaaakkkkmk',
    '.kaaaakkkkmmmmk.',
    'kkkkkkmmmmkkkk..',
    'kmmmmmkkkkaaak..',
    '.kkkkkaaaasaak..',
    '..kaaaaaasssak..',
    '...kkaaaaaskk...',
    '.....kkkkkk.....',
    '................',
    '................',
  ],
  lakehouse: [
    '................',
    '.......kk.......',
    '......kaak......',
    '.....kaaaak.....',
    '....kaaaaaak....',
    '...kaaaaaaaak...',
    '..kkkkkkkkkkkk..',
    '...kwwwwwwwwk...',
    '...kwaawwkkwk...',
    '...kwaawwkkwk...',
    '...kwwwwwkkwk...',
    '.kkkkkkkkkkkkkk.',
    '.mm.mmmm.mmmm.m.',
    'mmmm.mmmm.mmmm..',
    '..mmmm.mmmm.mmm.',
    '................',
  ],
  mascot: [
    '......yyyy......',
    '.......kk.......',
    '.......kk.......',
    '..kkkkkkkkkkkk..',
    '..kwwwwwwwwwwk..',
    '..kwkkwwwwkkwk..',
    '.kkwkkwwwwkkwkk.',
    '.kkwwwwwwwwwwkk.',
    '..kwwkkkkkkwwk..',
    '..kwwwwwwwwwwk..',
    '..kkkkkkkkkkkk..',
    '......kkkk......',
    '...kkkkkkkkkk...',
    '...kaaaaaaaak...',
    '...kayyaayyak...',
    '...kkkkkkkkkk...',
  ],
  data: [
    '................',
    '....kkkkkkkk....',
    '..kkwwwwwwwwkk..',
    '.kwwwwwwwwwwwwk.',
    '.kkwwwwwwwwwwkk.',
    '.kdkkkkkkkkkkdk.',
    '.kddddddddddddk.',
    '.kkddddddddddkk.',
    '.kdkkkkkkkkkkdk.',
    '.kddddddddddddk.',
    '.kkddddddddddkk.',
    '.kdkkkkkkkkkkdk.',
    '.kddddddddddddk.',
    '..kkddddddddkk..',
    '....kkkkkkkk....',
    '................',
  ],
  model: [
    '................',
    '.......kk.......',
    '......kddk......',
    '......kddk......',
    '.....kddddk.....',
    '....kddddddk....',
    '.kkkddddddddkkk.',
    'kddddddwwddddddk',
    'kddddddwwddddddk',
    '.kkkddddddddkkk.',
    '....kddddddk....',
    '.....kddddk.....',
    '......kddk......',
    '......kddk......',
    '.......kk.......',
    '................',
  ],
  deploy: [
    '.......kk.......',
    '......kwwk......',
    '.....kwwwwk.....',
    '.....kwddwk.....',
    '.....kwddwk.....',
    '.....kwwwwk.....',
    '....kkwwwwkk....',
    '...kdkwwwwkdk...',
    '..kddkwwwwkddk..',
    '..kdkkkkkkkkdk..',
    '..kk..kyyk..kk..',
    '......kyyk......',
    '.......yy.......',
    '......y..y......',
    '................',
    '................',
  ],
  shield: [
    '................',
    '..kkkkkkkkkkkk..',
    '..kddddddddddk..',
    '..kddddddddwdk..',
    '..kdddddddwwdk..',
    '..kdwddddwwddk..',
    '..kdwwddwwdddk..',
    '..kddwwwwddddk..',
    '..kdddwwdddddk..',
    '...kddddddddk...',
    '...kddddddddk...',
    '....kddddddk....',
    '.....kddddk.....',
    '......kddk......',
    '.......kk.......',
    '................',
  ],
  lock: [
    '................',
    '.....kkkkkk.....',
    '....kk....kk....',
    '....k......k....',
    '....k......k....',
    '....k......k....',
    '..kkkkkkkkkkkk..',
    '..kddddddddddk..',
    '..kddddkkddddk..',
    '..kdddkwwkdddk..',
    '..kddddwwddddk..',
    '..kddddwwddddk..',
    '..kddddddddddk..',
    '..kddddddddddk..',
    '..kkkkkkkkkkkk..',
    '................',
  ],
  gear: [
    '................',
    '.......kk.......',
    '...kk.kddk.kk...',
    '..kddkkddkkddk..',
    '..kdddddddddk...',
    '...kdddkkdddk...',
    '.kkddkkwwkkddkk.',
    'kdddkwwwwwwkdddk',
    'kdddkwwwwwwkdddk',
    '.kkddkkwwkkddkk.',
    '...kdddkkdddk...',
    '...kdddddddddk..',
    '..kddkkddkkddk..',
    '...kk.kddk.kk...',
    '.......kk.......',
    '................',
  ],
};

/** CSS variable behind each sprite color character (d is set per use). */
App.SPRITE_COLORS = { k: 'text', w: 'surface', s: 'surface2', a: 'accent', m: 'muted', g: 'ok', r: 'bad', y: 'warn' };

/** Horizontal runs [x, y, length] per color character of a sprite. */
App.spriteRuns = function (rows) {
  const out = {};
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length;) {
      const ch = row[x];
      let n = 1;
      while (row[x + n] === ch) n++;
      if (ch !== '.') (out[ch] ||= []).push([x, y, n]);
      x += n;
    }
  });
  return out;
};

/** Inline SVG sprite; parts drawn with 'd' take the color of domain 1-5 (accent otherwise). */
App.sprite = function (name, size = 32, domain) {
  const rows = App.sprites[name];
  const paths = Object.entries(App.spriteRuns(rows))
    .map(([ch, runs]) => `<path class="p-${ch}" d="${App.pixel.path(runs)}"/>`).join('');
  const style = domain ? ` style="--sprite-d: var(--d${domain})"` : '';
  return App.h('span', {
    class: 'sprite',
    'aria-hidden': 'true',
    html: `<svg viewBox="0 0 ${rows[0].length} ${rows.length}" width="${size}" height="${size}" shape-rendering="crispEdges"${style}>${paths}</svg>`,
  });
};

/** Sprite name for each exam domain. */
App.DOMAIN_SPRITES = { 1: 'data', 2: 'model', 3: 'deploy', 4: 'shield', 5: 'lock', 6: 'gear', 7: 'lakehouse', 8: 'tower', 9: 'planet' };

/** 9x9 pixel icons ('#' lit), drawn at 2x in the current text color. */
App.icons = {
  check: ['.........', '........#', '.......##', '......##.', '#....##..', '##..##...', '.####....', '..##.....', '.........'],
  cross: ['.........', '.##...##.', '.###.###.', '..#####..', '...###...', '..#####..', '.###.###.', '.##...##.', '.........'],
  flag: ['#........', '#######..', '#.....#..', '#....#...', '#.....#..', '#######..', '#........', '#........', '#........'],
  clock: ['..#####..', '.#.....#.', '#...#...#', '#...#...#', '#...##..#', '#.......#', '#.......#', '.#.....#.', '..#####..'],
  help: ['..#####..', '.#.....#.', '#..###..#', '#.....#.#', '#...##..#', '#...#...#', '#.......#', '.#..#..#.', '..#####..'],
  pause: ['.........', '.##...##.', '.##...##.', '.##...##.', '.##...##.', '.##...##.', '.##...##.', '.##...##.', '.........'],
  bulb: ['..#####..', '.#.....#.', '#..#....#', '#.#.....#', '.#.....#.', '..#...#..', '..#####..', '...###...', '...###...'],
  arrow: ['.........', '.....#...', '......#..', '.......#.', '#########', '.......#.', '......#..', '.....#...', '.........'],
  book: ['.........', '.###.###.', '#...#...#', '#...#...#', '#...#...#', '#...#...#', '#...#...#', '.###.###.', '.........'],
};

/** Inline SVG pixel icon by name. */
App.icon = function (name) {
  const d = App.pixel.path(App.spriteRuns(App.icons[name])['#']);
  return App.h('span', {
    class: 'icon',
    'aria-hidden': 'true',
    html: `<svg viewBox="0 0 9 9" width="18" height="18" shape-rendering="crispEdges"><path fill="currentColor" d="${d}"/></svg>`,
  });
};
