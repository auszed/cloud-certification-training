/* Shards explainer: partition keys and hot shards, sizing writes and reads, and a streaming feature pipeline. Traffic is illustrative; shard limits are the documented ones. */
App.widgets['shard-lab'] = function (stageEl, controlsEl) {
  const SHARDS = 4, WRITE_RECORDS = 1000, WRITE_MB = 1, READ_MB = 2;
  /** Share of traffic per shard for each partition key choice. */
  const SPREAD = {
    store: [0.7, 0.2, 0.1, 0],
    customer: [0.27, 0.24, 0.25, 0.24],
    random: [0.25, 0.25, 0.25, 0.25],
  };
  const KEY_NOTES = {
    store: 'Partition key = store ID. The flagship store sends 70% of all events, and every event with the same key goes to the same shard, so one shard is hot while another is idle.',
    customer: 'Partition key = customer ID. Thousands of distinct keys hash evenly across the shards, and each customer\'s events stay in order on one shard.',
    random: 'A random key spreads load perfectly, but a customer\'s events land on different shards, so their order is lost. Use it only when order does not matter.',
  };
  const SINKS = {
    features: ['FEATURES', ['APP EVENTS', 'KINESIS', 'FLINK', 'FEATURE STORE'], 'Managed Service for Apache Flink reads the stream, computes windowed features such as orders per customer in the last 10 minutes, and writes them to the SageMaker Feature Store online store for real-time fraud scoring. The offline store keeps the history for training.'],
    archive: ['ARCHIVE', ['APP EVENTS', 'KINESIS', 'FIREHOSE', 'S3 PARQUET'], 'Amazon Data Firehose reads the same stream and lands it in S3, batching records and converting JSON to Parquet, with no code. Each consumer reads the stream independently.'],
    kafka: ['KAFKA', ['APP EVENTS', 'AMAZON MSK', 'FLINK', 'FEATURE STORE'], 'Teams already on Apache Kafka use Amazon MSK instead of Kinesis. Partitions play the role of shards, and the key decides the partition. Flink reads from MSK the same way.'],
  };

  const views = {
    keys(S, k) {
      const rate = k.ui.rate, loads = SPREAD[k.ui.key].map(s => Math.round(s * rate));
      S.text(`${rate} RECORDS/S`, 2, 2, 'muted');
      loads.forEach((l, i) => {
        const y = 14 + i * 16, over = l > WRITE_RECORDS;
        S.text(`SHARD ${i + 1}`, 2, y, 'text');
        k.bar(S, 52, y, 80, 7, l, WRITE_RECORDS * 2, over ? 'bad' : 'd1');
        S.text(String(l), 136, y, over ? 'bad' : 'muted');
      });
      S.rect(52 + 40, 12, 1, 62, 'warn'); S.text('LIMIT', 80, 78, 'warn');
      const hot = loads.filter(l => l > WRITE_RECORDS).length;
      if (hot) S.text('THROTTLED', 2, 90, 'bad');
      return {
        label: `${rate} records per second, partition key by ${k.ui.key}: ${hot ? `${hot} shard over the 1,000 records per second limit` : 'every shard within its limit'}.`,
        readout: [k.p(KEY_NOTES[k.ui.key]), k.p(hot ? 'Writes to the hot shard fail with `ProvisionedThroughputExceededException` even though the stream as a whole has spare capacity. Adding shards does not help much: fix the key.' : 'Each shard accepts up to 1,000 records or 1 MB per second of writes.')],
      };
    },

    capacity(S, k) {
      const mb = k.ui.mb, consumers = k.ui.consumers, efo = k.ui.efo;
      const forWrites = Math.ceil(mb / WRITE_MB), forReads = efo ? Math.ceil(mb / READ_MB) : Math.ceil((mb * consumers) / READ_MB);
      const need = Math.max(forWrites, forReads);
      S.text(`${mb} MB/S IN  ${consumers} CONSUMERS`, 2, 2, 'muted');
      S.text('FOR WRITES', 2, 18, 'text'); k.bar(S, 72, 18, 60, 7, forWrites, 40, 'd1'); S.text(String(forWrites), 136, 18, 'text');
      S.text('FOR READS', 2, 34, 'text'); k.bar(S, 72, 34, 60, 7, forReads, 40, forReads > forWrites ? 'warn' : 'd1'); S.text(String(forReads), 136, 34, 'text');
      S.text(`SHARDS NEEDED ${need}`, 2, 56, 'accent');
      S.text(efo ? 'ENHANCED FAN-OUT' : 'SHARED READS', 2, 72, 'muted');
      return {
        label: `${mb} MB per second in, ${consumers} consumers${efo ? ' with enhanced fan-out' : ''}: ${need} shards needed.`,
        readout: [
          k.p(`Writes need ${forWrites} shards (1 MB per second each). ${efo ? `With enhanced fan-out each consumer gets its own 2 MB per second per shard, so reads need only ${forReads}.` : `Without enhanced fan-out all ${consumers} consumers share 2 MB per second per shard (and 5 reads per second), so reads need ${forReads}.`} Provisioned mode: ${need} shards.`),
          k.p('On-demand mode manages shards for you and scales with traffic, which removes most sizing work for spiky or unknown loads.'),
        ],
      };
    },

    pipeline(S, k) {
      const [title, boxes, note] = SINKS[k.ui.sink];
      S.text(title, 2, 2, 'muted');
      boxes.forEach((b, i) => { k.labelBox(S, 2 + (i % 2) * 79, 14 + Math.floor(i / 2) * 30, 77, b, i === 3 ? 'accent' : 'line'); if (i % 2) S.rect(79, 20 + Math.floor(i / 2) * 30, 2, 1, 'accent'); });
      S.rect(120, 27, 1, 10, 'accent'); S.rect(40, 36, 81, 1, 'accent'); S.rect(40, 36, 1, 8, 'accent');
      return { label: note, readout: [k.p(note)] };
    },
  };

  const tools = {
    keys: k => [k.seg('Partition key', 'key', [['store', 'Store ID'], ['customer', 'Customer ID'], ['random', 'Random']]), k.slider('Records per second', 'rate', 400, 3600, 200)],
    capacity: k => [k.slider('MB per second in', 'mb', 1, 20, 1), k.slider('Consumers', 'consumers', 1, 5, 1), k.seg('Reads', 'efo', [[false, 'Shared'], [true, 'Enhanced fan-out']])],
    pipeline: k => [k.seg('Use', 'sink', [['features', 'Features'], ['archive', 'Archive to S3'], ['kafka', 'Kafka']])],
  };

  return App.xpWidget(stageEl, controlsEl, { defaults: { view: 'keys', key: 'store', rate: 2000, mb: 4, consumers: 3, efo: false, sink: 'features' }, views, tools });
};
