/* Observability explainer, section 3: guardrail interventions by policy, and the signals for voice, image and video. Counts are illustrative. */
App.widgets['obs-signals'] = function (stageEl, controlsEl) {
  const POLICIES = [['CONTENT', 'ContentPolicy'], ['TOPIC', 'TopicPolicy'], ['WORD', 'WordPolicy'], ['SENSITIVE', 'SensitiveInformationPolicy'], ['GROUNDING', 'ContextualGroundingPolicy']];
  const INTERVENED = { Input: [42, 18, 5, 12, 0], Output: [9, 3, 1, 25, 31] };
  /** name, canvas title, button label */
  const CHANNELS = {
    ws: ['Voice over WebSocket', 'VOICE: WEBSOCKET', 'WebSocket voice'],
    rtc: ['Voice and video over WebRTC', 'VOICE+VIDEO: WEBRTC', 'WebRTC voice and video'],
    image: ['Image generation', 'IMAGES', 'Images'],
    video: ['Video', 'VIDEO', 'Video'],
  };

  /** A labelled chain of boxes joined by two-way links. */
  const chain = (S, k, y, boxes) => boxes.forEach(([text, w, x, c], i) => {
    k.labelBox(S, x, y, w, text, c || 'line');
    if (i) { const px = boxes[i - 1][2] + boxes[i - 1][1]; S.rect(px, y + 6, x - px, 1, 'accent'); }
  });

  const views = {
    guard(S, k) {
      const counts = INTERVENED[k.ui.source], max = 45;
      S.text(`INTERVENED: ${k.ui.source.toUpperCase()}`, 2, 2, 'muted');
      POLICIES.forEach(([short], i) => {
        const y = 14 + i * 15;
        S.text(short, 2, y, 'text');
        k.bar(S, 60, y + 1, 76, 6, counts[i], max, k.ui.source === 'Input' ? 'd1' : 'd2');
        S.text(String(counts[i]), 140, y, 'muted');
      });
      const top = POLICIES[counts.indexOf(Math.max(...counts))][1];
      return {
        label: `Guardrail interventions on ${k.ui.source.toLowerCase()} by policy type; most come from ${top}.`,
        readout: [
          k.p(`\`InvocationsIntervened\` split by \`GuardrailPolicyType\` and \`GuardrailContentSource\` = ${k.ui.source}. Most interventions: \`${top}\` (illustrative counts).`),
          k.p('A spike on Input points at users or prompt attacks; a spike on Output points at the model or the retrieved content. `TextUnitCount` counts the text units the policies consume.'),
        ],
      };
    },

    media(S, k) {
      const c = k.ui.channel;
      S.text(CHANNELS[c][1], 2, 2, 'muted');
      if (c === 'ws') {
        chain(S, k, 14, [['USER', 30, 2], ['AGENT', 40, 58, 'accent'], ['FM', 30, 128]]);
        S.text('WEBSOCKET', 2, 32, 'muted');
        [['CONNECTIONS', k.ui.calls, 300], ['IN BYTES', k.ui.calls * 8, 2400], ['OUT BYTES', k.ui.calls * 6, 2400]].forEach(([t, v, max], i) => {
          S.text(t, 2, 46 + i * 16, 'text');
          k.bar(S, 72, 47 + i * 16, 84, 6, v, max, 'accent');
        });
      } else if (c === 'rtc') {
        k.dashed(S, 52, 10, 106, 26, 'accent');
        S.text('VPC', 132, 40, 'muted');
        chain(S, k, 16, [['USER', 30, 2], ['TURN', 34, 40], ['AGENT', 40, 112, 'accent']]);
        S.text('TURN RELAY REQUIRED', 2, 56, 'warn');
        S.text('NO STREAMING', 2, 72, 'muted');
        S.text('METRICS LISTED', 2, 82, 'muted');
      } else if (c === 'image') {
        chain(S, k, 14, [['PROMPT', 40, 2], ['MODEL', 40, 60, 'accent']]);
        [0, 1, 2, 3].forEach(i => { S.box(110 + (i % 2) * 24, 10 + Math.floor(i / 2) * 20, 20, 16, 'surface2', 'line'); S.circle(120 + (i % 2) * 24, 18 + Math.floor(i / 2) * 20, 3, 'warn', true); });
        S.text('OUTPUTIMAGECOUNT', 2, 60, 'text');
        S.text('BY MODEL SIZE STEPS', 2, 72, 'muted');
      } else {
        chain(S, k, 14, [['MODEL', 40, 2, 'accent'], ['LOGS', 34, 62]]);
        S.box(118, 10, 38, 22, 'surface2', 'line'); S.text('S3', 131, 17, 'text');
        S.rect(96, 20, 22, 1, 'accent');
        S.text('VIDEO DATA: S3 ONLY', 2, 50, 'text');
        S.text('NO VIDEO METRIC', 2, 66, 'muted');
      }
      const notes = {
        ws: [`${k.ui.calls} concurrent voice calls (illustrative). AgentCore Runtime streams audio both ways over WebSocket, for example with Amazon Nova Sonic, and publishes \`ActiveStreamingConnections\`, \`InboundStreamingBytesProcessed\` and \`OutboundStreamingBytesProcessed\` for WebSocket agents.`,
          'Connections that drop suddenly or bytes that stop flowing reveal broken calls before users complain.'],
        rtc: ['WebRTC carries real-time audio and video to browser and mobile clients over UDP. It needs VPC network mode and a TURN relay: Amazon Kinesis Video Streams managed TURN, a third-party provider or your own servers.',
          'The documented streaming metrics are for WebSocket, so watch the runtime `Latency`, errors and sessions for WebRTC agents.'],
        image: ['Image models publish `OutputImageCount` in `AWS/Bedrock`, with the dimensions model ID, image size and bucketed step size. It is the image counterpart of the token counts.',
          'Model invocation logging can also record Image data: binary images go to Amazon S3 only.'],
        video: ['There is no video runtime metric in `AWS/Bedrock`. Model invocation logging has a Video data type: large and binary data is stored in Amazon S3, not CloudWatch Logs.',
          'Track video jobs through their logs and the generated files in your S3 bucket.'],
      }[c];
      return { label: `${CHANNELS[c][0]}: ${notes[0]}`, readout: notes.map(n => k.p(n)) };
    },
  };

  const tools = {
    guard: k => [k.seg('Content source', 'source', [['Input', 'Input'], ['Output', 'Output']])],
    media: k => [k.seg('Channel', 'channel', Object.entries(CHANNELS).map(([key, v]) => [key, v[2]])),
      k.ui.channel === 'ws' && k.slider('Concurrent calls', 'calls', 10, 300, 10)].filter(Boolean),
  };

  return App.xpWidget(stageEl, controlsEl, { defaults: { view: 'guard', source: 'Input', channel: 'ws', calls: 80 }, views, tools });
};
