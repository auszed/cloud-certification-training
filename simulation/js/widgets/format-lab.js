/* Formats explainer: rows versus columns, data scanned per format and partitioning, and S3 storage classes over a dataset's life. Sizes are illustrative. */
App.widgets['format-lab'] = function (stageEl, controlsEl) {
  const RAW_GB = 365, COLS = 40, USED = 3;
  const FORMATS = {
    csv: ['CSV', RAW_GB, 'Plain CSV: every query reads every byte of every row, all 40 columns of all 365 days.'],
    gzip: ['CSV GZIP', RAW_GB / 4, 'Compressed CSV is four times smaller, so scans cost less, but it is still row-based: all 40 columns are read. And a gzip file cannot be split for parallel reads.'],
    parquet: ['PARQUET', (RAW_GB / 4) * (USED / COLS), 'Parquet stores each column separately, compressed, with min and max statistics per block. The query reads only its 3 columns.'],
    part: ['PARQUET + DATE', (RAW_GB / 4) * (USED / COLS) / 365, 'Partitioned by date (s3://.../date=2026-11-27/), the query reads only one day\'s folder. Partition on the column most queries filter by.'],
  };
  const LIFE = [
    ['0-30 DAYS', 'STANDARD', 'Training reads the current data every night: S3 Standard, no retrieval fees, no minimum duration.'],
    ['30-90 DAYS', 'STANDARD-IA', 'Read only for occasional retraining: S3 Standard-IA costs less to store but charges per GB retrieved, with a 30-day minimum.'],
    ['90 DAYS+', 'DEEP ARCHIVE', 'Kept for seven years, only for audits: S3 Glacier Deep Archive is the lowest-cost class, with restores within 12 hours and a 180-day minimum.'],
    ['UNKNOWN', 'INT-TIERING', 'Access patterns unknown or changing: S3 Intelligent-Tiering moves objects between tiers automatically, with no minimum duration.'],
  ];

  const views = {
    layout(S, k) {
      const col = k.ui.layout === 'col';
      S.text(col ? 'COLUMNAR: READ 3 COLUMNS' : 'ROWS: READ EVERYTHING', 2, 2, 'muted');
      for (let r = 0; r < 8; r++) for (let c = 0; c < 10; c++) {
        const used = [1, 4, 7].includes(c), read = col ? used : true;
        S.rect(4 + c * 15, 14 + r * 9, 13, 7, read ? (used ? 'accent' : 'd4') : 'surface2');
      }
      S.text(col ? 'READ 30%' : 'READ 100%', 2, 90, col ? 'ok' : 'bad');
      const note = col
        ? 'Columnar formats (Parquet, ORC) store each column together, so a query that needs 3 of 10 columns reads only those strips. Similar values sit side by side and compress well.'
        : 'Row formats (CSV, JSON Lines, Avro) store each record together. Good for writing one record at a time and for exchanging files, but every query reads every column.';
      return { label: note, readout: [k.p(note)] };
    },

    scan(S, k) {
      const [name, gb, note] = FORMATS[k.ui.fmt];
      S.text('1 DAY - 3 OF 40 COLUMNS', 2, 2, 'muted');
      Object.entries(FORMATS).forEach(([key, [n, g]], i) => {
        const y = 16 + i * 17, on = key === k.ui.fmt;
        S.text(n, 2, y, on ? 'text' : 'muted');
        k.bar(S, 70, y, 52, 7, Math.max(g, 0.5), RAW_GB, on ? 'accent' : 'border');
        k.right(S, g >= 1 ? `${Math.round(g)} GB` : `${Math.round(g * 1000)} MB`, y, on ? 'text' : 'muted');
      });
      return {
        label: `${name}: the query scans about ${gb >= 1 ? `${Math.round(gb)} GB` : `${Math.round(gb * 1000)} MB`}.`,
        readout: [k.p(note), k.p('Amazon Athena charges for the data each query scans, so the scan size is the bill. Athena CTAS (CREATE TABLE AS SELECT) can rewrite a CSV table as partitioned Parquet in one query.')],
      };
    },

    life(S, k) {
      const i = k.ui.age, [age, cls, note] = LIFE[i];
      S.text('TRAINING DATA BY AGE', 2, 2, 'muted');
      LIFE.forEach(([a, c], j) => { const on = j === i; S.text(a, 2, 16 + j * 17, on ? 'text' : 'muted'); k.labelBox(S, 88, 13 + j * 17, 70, c, on ? 'accent' : 'border', on ? 'surface2' : 'surface'); });
      return {
        label: `${age}: ${cls.toLowerCase()}. ${note}`,
        readout: [k.p(note), k.p('A Lifecycle rule moves objects as they age, or expires them. Records that must not be changed or deleted, even by admins, need S3 Object Lock in compliance mode.')],
      };
    },
  };

  const tools = {
    layout: k => [k.seg('Layout', 'layout', [['row', 'Row format'], ['col', 'Columnar']])],
    scan: k => [k.seg('Format', 'fmt', [['csv', 'CSV'], ['gzip', 'CSV gzip'], ['parquet', 'Parquet'], ['part', 'Parquet, partitioned']])],
    life: k => [k.seg('Age', 'age', LIFE.map(([a], i) => [i, a[0] + a.slice(1).toLowerCase()]))],
  };

  return App.xpWidget(stageEl, controlsEl, { defaults: { view: 'layout', layout: 'row', fmt: 'csv', age: 0 }, views, tools });
};
