/* Embeddings explainer: meaning as points with nearest neighbors, embedding models by modality, dimensions and storage, and vector store choice. Points are a 2D illustration. */
App.widgets['embed-space'] = function (stageEl, controlsEl) {
  const CX = 52, CY = 50;
  /** [label, x, y] relative to the center; clusters for chains, tires and brakes. */
  const ITEMS = [
    ['11S CHAIN', 30, -18], ['CHAIN TOOL', 24, -26], ['QUICK LINK', 36, -10], ['10S CHAIN', 20, -14],
    ['ROAD TIRE', -34, -16], ['TUBE', -28, -24], ['TIRE LEVER', -38, -6],
    ['DISC PADS', -6, 30], ['ROTOR', 4, 34], ['BRAKE CABLE', -14, 22],
  ];
  const QUERY = ['CHAIN FOR 11-SPEED?', 28, -16];
  const MODELS = {
    titan: ['TITAN TEXT V2', [1, 0, 0, 0, 0], 'Titan Text Embeddings V2: text only, up to 8,192 tokens, with 1,024 (default), 512 or 256 dimensions. It can normalize vectors and return binary embeddings.'],
    multi: ['TITAN MULTIMODAL G1', [1, 1, 0, 0, 0], 'Titan Multimodal Embeddings G1: text and images in one space, so a text query finds product photos. 1,024 (default), 384 or 256 dimensions.'],
    nova: ['NOVA MULTIMODAL', [1, 1, 1, 1, 1], 'Amazon Nova Multimodal Embeddings: text, documents, images, video and audio in one space, with 3,072, 1,024, 384 or 256 dimensions. The asynchronous API segments long video and audio.'],
  };
  const STORES = {
    s3: ['S3 VECTORS', 'Amazon S3 Vectors: pay per use, up to 2 billion vectors per index, sub-second queries when infrequent. The lowest-cost choice for large sets that are queried now and then.'],
    os: ['OPENSEARCH', 'Amazon OpenSearch Service (managed domains or Serverless): k-NN search at high query rates with low latency, plus keyword search, filters and aggregations for hybrid search.'],
    pg: ['AURORA PGVECTOR', 'Aurora PostgreSQL with pgvector: vectors next to the orders and customers tables, so one SQL query can join similarity with relational filters and transactions.'],
  };

  const dist = (a, b, metric) => {
    if (metric === 'euclid') return Math.hypot(a[1] - b[1], a[2] - b[2]);
    const dot = a[1] * b[1] + a[2] * b[2];
    return 1 - dot / (Math.hypot(a[1], a[2]) * Math.hypot(b[1], b[2]));
  };

  const views = {
    space(S, k) {
      const ranked = ITEMS.map(it => [it, dist(QUERY, it, k.ui.metric)]).sort((a, b) => a[1] - b[1]);
      const near = new Set(ranked.slice(0, k.ui.k).map(r => r[0][0]));
      S.rect(CX, 8, 1, 84, 'surface2'); S.rect(4, CY, 96, 1, 'surface2');
      ITEMS.forEach(([name, x, y]) => S.rect(CX + x - 1, CY + y - 1, 3, 3, near.has(name) ? 'accent' : 'd1'));
      S.circle(CX + QUERY[1], CY + QUERY[2], 3, 'warn');
      k.right(S, 'NEAREST', 4, 'muted');
      ranked.slice(0, k.ui.k).forEach(([it], i) => k.right(S, it[0], 14 + i * 10, 'text'));
      return {
        label: `Query "${QUERY[0]}": the ${k.ui.k} nearest items by ${k.ui.metric === 'cosine' ? 'cosine' : 'Euclidean'} distance are ${ranked.slice(0, k.ui.k).map(r => r[0][0].toLowerCase()).join(', ')}.`,
        readout: [k.p(`The question is embedded into the same space as the catalog. The ${k.ui.k} nearest items, by ${k.ui.metric === 'cosine' ? 'cosine distance (angle)' : 'Euclidean distance (straight line)'}, are: ${ranked.slice(0, k.ui.k).map(r => r[0][0].toLowerCase()).join(', ')}.`),
          k.p('Real embeddings have hundreds or thousands of dimensions; this is a 2D sketch. Similar meaning lands close together even with different words, which is why "quick link" is near "11s chain".')],
      };
    },

    models(S, k) {
      const [name, mods, note] = MODELS[k.ui.model];
      S.text(name, 2, 2, 'muted');
      ['TEXT', 'IMAGE', 'DOCUMENT', 'VIDEO', 'AUDIO'].forEach((m, i) => {
        const on = mods[i];
        k.labelBox(S, 2, 14 + i * 15, 70, m, on ? 'accent' : 'border', on ? 'surface2' : 'surface');
        S.rect(72, 20 + i * 15, 16, 1, on ? 'accent' : 'border');
      });
      S.box(90, 30, 66, 30, 'surface2', 'accent'); S.text('ONE SPACE', 96, 41, 'text');
      return { label: note, readout: [k.p(note), k.p('Embed the documents and the queries with the same model and the same dimensions. Vectors from different models cannot be compared, so changing models means re-embedding everything.')] };
    },

    dims(S, k) {
      const d = k.ui.dims, bin = k.ui.bin, bytes = bin ? d / 8 : d * 4, gb = (bytes * 20e6) / 1e9;
      S.text('20 MILLION CHUNKS', 2, 2, 'muted');
      [[1024, 'd1'], [512, 'd1'], [256, 'd1']].forEach(([dd], i) => {
        const b = bin ? dd / 8 : dd * 4, g = (b * 20e6) / 1e9, on = dd === d;
        S.text(`${dd} DIMS`, 2, 16 + i * 16, on ? 'text' : 'muted');
        k.bar(S, 60, 16 + i * 16, 64, 7, g, 82, on ? 'accent' : 'border');
        k.right(S, `${Math.round(g)} GB`, 16 + i * 16, on ? 'text' : 'muted');
      });
      S.text(bin ? 'BINARY: 1 BIT EACH' : 'FLOAT32: 4 BYTES EACH', 2, 70, 'text');
      return {
        label: `${d} dimensions, ${bin ? 'binary' : 'float32'}: about ${gb.toFixed(1)} GB for 20 million vectors.`,
        readout: [k.p(`${d} dimensions x ${bin ? '1 bit' : '4 bytes'} x 20 million chunks = about ${gb.toFixed(1)} GB before index overhead. Fewer dimensions and binary vectors cut storage and speed up search, at some cost in retrieval accuracy: test recall on your own queries.`)],
      };
    },

    stores(S, k) {
      const pick = k.ui.sql ? 'pg' : k.ui.qps > 50 ? 'os' : 's3', [name, note] = STORES[pick];
      S.text('YOUR SPEC', 2, 2, 'muted');
      S.text(`${k.ui.vectors}M VECTORS`, 2, 14, 'text');
      S.text(`${k.ui.qps} QUERIES/S`, 2, 24, 'text');
      S.text(k.ui.sql ? 'JOIN WITH SQL' : 'NO SQL JOINS', 2, 34, 'text');
      Object.entries(STORES).forEach(([key, [n]], i) => k.labelBox(S, 2, 50 + i * 15, 100, n, key === pick ? 'accent' : 'border', key === pick ? 'surface2' : 'surface'));
      return { label: `${k.ui.vectors} million vectors, ${k.ui.qps} queries per second${k.ui.sql ? ', joined with SQL' : ''}: ${name.toLowerCase()}. ${note}`, readout: [k.p(note), k.p('All three can be the vector store of a Bedrock knowledge base. Approximate indexes such as HNSW trade memory and build time for fast search.')] };
    },
  };

  const tools = {
    space: k => [k.slider('Neighbors k', 'k', 1, 6, 1), k.seg('Distance', 'metric', [['cosine', 'Cosine'], ['euclid', 'Euclidean']])],
    models: k => [k.seg('Model', 'model', [['titan', 'Titan Text V2'], ['multi', 'Titan Multimodal G1'], ['nova', 'Nova Multimodal']])],
    dims: k => [k.seg('Dimensions', 'dims', [[1024, '1,024'], [512, '512'], [256, '256']]), k.seg('Type', 'bin', [[false, 'Float'], [true, 'Binary']])],
    stores: k => [k.slider('Vectors, millions', 'vectors', 1, 2000, 50), k.slider('Queries per second', 'qps', 1, 500, 10), k.seg('SQL joins', 'sql', [[false, 'No'], [true, 'Yes']])],
  };

  return App.xpWidget(stageEl, controlsEl, { defaults: { view: 'space', k: 3, metric: 'cosine', model: 'titan', dims: 1024, bin: false, vectors: 500, qps: 5, sql: false }, views, tools });
};
