/* Security explainer: scoping an execution role, enforcing settings with condition keys, a private VPC path, and network isolation. */
App.widgets['secure-net'] = function (stageEl, controlsEl) {
  const BUCKETS = [['TRAIN DATA', 'read'], ['MODEL OUT', 'write'], ['HR FILES', null], ['FINANCE', null]];
  const REQUESTS = {
    good: ['Endpoint in the approved subnets, isolated, with a KMS volume key', true, true, true],
    novpc: ['Endpoint without VpcConfig', false, true, true],
    open: ['Training job without network isolation', true, false, true],
    nokms: ['Training job without a volume KMS key', true, true, false],
  };
  const PATHS = {
    invoke: ['The shop\'s app in a private subnet calls `InvokeEndpoint`. With an interface VPC endpoint for the SageMaker AI Runtime (AWS PrivateLink) and private DNS, the request never leaves the AWS network, and the SDK code does not change. Amazon Bedrock has its own interface endpoints, such as `bedrock-runtime`.', ['APP', 'VPC ENDPT', 'ENDPOINT']],
    s3: ['The model container reads artifacts from S3. Without internet access it needs a VPC endpoint for S3: a gateway endpoint adds a route to the subnets\' route tables. A custom endpoint policy can allow only the shop\'s buckets.', ['ENDPOINT', 'S3 GW EP', 'S3']],
    out: ['The container tries to reach the internet. Private subnets have no route out unless you add a NAT gateway; with network isolation the container cannot call anything at all.', ['ENDPOINT', 'NO ROUTE', 'INTERNET']],
  };

  const views = {
    role(S, k) {
      const scoped = k.ui.role === 'scoped';
      S.text(scoped ? 'SCOPED ROLE' : 'S3 STAR ON STAR', 2, 2, 'muted');
      k.labelBox(S, 2, 40, 44, 'JOB', 'accent');
      BUCKETS.forEach(([name, need], i) => {
        const y = 8 + i * 22, allowed = !scoped || need;
        k.labelBox(S, 92, y, 66, name, allowed ? (need ? 'ok' : 'bad') : 'border', allowed ? 'surface2' : 'surface');
        S.rect(46, 46, 20, 1, 'line'); S.rect(66, Math.min(46, y + 6), 1, Math.abs(46 - y - 6) + 1, 'line');
        S.rect(66, y + 6, 26, 1, allowed ? (need ? 'ok' : 'bad') : 'border');
      });
      S.text(scoped ? 'NEEDED ONLY' : '2 TOO MANY', 2, 72, scoped ? 'ok' : 'bad');
      return {
        label: scoped ? 'The scoped role reaches only the training data and the output path.' : 'A wildcard S3 policy lets the training job read HR and finance files too.',
        readout: [k.p(scoped
          ? 'Scoped: `s3:ListBucket` on the input bucket, `s3:GetObject` on the input prefix, `s3:PutObject` on the output path, and `kms:Decrypt` on the data key. A compromised container can reach nothing else.'
          : 'A wildcard `s3:*` on `*` works on the first try, which is why it spreads. But the job can now read every bucket in the account, including HR and finance.'),
        k.p('The execution role is what SageMaker AI assumes to run the job or host the model. Never put access keys in containers or code.')],
      };
    },

    conditions(S, k) {
      const [name, vpc, iso, kms] = REQUESTS[k.ui.req], ok = vpc && iso && kms;
      S.text('CREATE REQUEST', 2, 2, 'muted');
      [['sagemaker:VpcSubnets', vpc], ['sagemaker:NetworkIsolation', iso], ['sagemaker:VolumeKmsKey', kms]].forEach(([key, pass], i) => {
        const y = 16 + i * 16;
        S.text(key.replace('sagemaker:', '').toUpperCase(), 2, y, 'text');
        k.right(S, pass ? 'OK' : 'MISSING', y, pass ? 'ok' : 'bad');
      });
      k.labelBox(S, 2, 70, 156, ok ? 'ALLOWED' : 'ACCESS DENIED', ok ? 'ok' : 'bad');
      return {
        label: `${name}: ${ok ? 'allowed' : 'denied by an IAM condition'}.`,
        readout: [k.p(`${name}: ${ok ? 'allowed.' : 'denied.'} The data scientists' IAM policy allows \`CreateTrainingJob\` and \`CreateModel\` only when the condition keys \`sagemaker:VpcSubnets\`, \`sagemaker:NetworkIsolation\` and \`sagemaker:VolumeKmsKey\` match the approved values, so nobody can launch an open job, even by mistake.`),
          k.p('AWS Config rules report resources that drift from the rules anyway, and AWS CloudTrail records who created them.')],
      };
    },

    vpc(S, k) {
      const [, hops] = PATHS[k.ui.path], blocked = k.ui.path === 'out';
      S.box(2, 10, 98, 74, 'surface', 'line'); S.text('VPC', 6, 13, 'muted');
      S.box(8, 24, 42, 54, 'surface2', 'border'); S.text('AZ A', 12, 27, 'muted');
      S.box(54, 24, 42, 54, 'surface2', 'border'); S.text('AZ B', 58, 27, 'muted');
      S.rect(14, 40, 30, 10, 'd3'); S.rect(60, 40, 30, 10, 'd3');
      S.text('SG', 24, 56, 'muted'); S.text('SG', 70, 56, 'muted');
      hops.forEach((h, i) => S.text(h, 104, 22 + i * 16, i === 1 && blocked ? 'bad' : 'text'));
      S.rect(108, 30, 1, 6, blocked ? 'bad' : 'accent'); S.rect(108, 46, 1, 6, blocked ? 'bad' : 'accent');
      S.text('2 SUBNETS', 6, 88, 'muted');
      return { label: PATHS[k.ui.path][0], readout: [k.p(PATHS[k.ui.path][0]), k.p('Set `VpcConfig` on the model with subnets in at least two Availability Zones and a security group. SageMaker AI places network interfaces for the endpoint there.')] };
    },

    isolation(S, k) {
      const on = k.ui.iso;
      S.box(40, 30, 60, 30, 'surface2', on ? 'ok' : 'line'); S.text('CONTAINER', 46, 41, 'text');
      k.labelBox(S, 2, 4, 40, 'S3 IN'); k.labelBox(S, 106, 4, 52, 'API OUT');
      k.labelBox(S, 2, 76, 40, 'S3 OUT'); k.labelBox(S, 106, 76, 52, 'S3 CALL');
      S.rect(22, 17, 1, 13, 'ok'); S.rect(22, 60, 1, 16, 'ok');
      S.rect(130, 17, 1, 13, on ? 'bad' : 'warn'); S.rect(130, 60, 1, 16, on ? 'bad' : 'warn');
      if (on) { S.text('X', 128, 22, 'bad'); S.text('X', 128, 66, 'bad'); }
      S.text('ROLE', 26, 20, 'muted');
      return {
        label: on ? 'Network isolation on: the container cannot make any outbound call; SageMaker AI still moves the S3 data for it.' : 'Network isolation off: the container can call out wherever the network allows.',
        readout: [k.p(on
          ? 'With `EnableNetworkIsolation`, the container cannot make any outbound call, not even to S3. SageMaker AI still downloads the input data and uploads the output for it, using the execution role. Use it for third-party or untrusted container code.'
          : 'Without network isolation, a third-party container could send your data anywhere the network allows. A VPC limits where; network isolation removes the network from the container entirely.'),
        k.p('Also scan the container images: Amazon ECR enhanced scanning with Amazon Inspector finds OS and package vulnerabilities and rescans when new CVEs appear.')],
      };
    },
  };

  const tools = {
    role: k => [k.seg('Execution role', 'role', [['wide', 's3:* on *'], ['scoped', 'Scoped']])],
    conditions: k => [k.seg('Request', 'req', [['good', 'Compliant'], ['novpc', 'No VPC'], ['open', 'Not isolated'], ['nokms', 'No KMS key']])],
    vpc: k => [k.seg('Traffic', 'path', [['invoke', 'App to endpoint'], ['s3', 'Endpoint to S3'], ['out', 'To the internet']])],
    isolation: k => [k.seg('Network isolation', 'iso', [[false, 'Off'], [true, 'On']])],
  };

  return App.xpWidget(stageEl, controlsEl, { defaults: { view: 'role', role: 'wide', req: 'good', path: 'invoke', iso: false }, views, tools });
};
