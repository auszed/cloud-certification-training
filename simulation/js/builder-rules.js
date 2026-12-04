/* Architecture Builder rules: the kind of piece each product is, and which kinds can connect. */
(function () {
  /** Kind of piece: [label, shape on the board]. */
  const KINDS = {
    users: ['Users', 'users'], dns: ['DNS', 'slab'], cdn: ['CDN', 'slab'], lb: ['Load balancer', 'box'],
    gateway: ['API gateway', 'box'], compute: ['Compute', 'box'], fn: ['Functions', 'box'], cache: ['Cache', 'cyl'],
    db: ['Database', 'cyl'], storage: ['Storage', 'cyl'], queue: ['Messaging', 'slab'], network: ['Networking', 'slab'],
    integration: ['Integration', 'slab'], analytics: ['Analytics', 'cyl'], ai: ['AI', 'box'], devtools: ['Developer tools', 'box'],
    migration: ['Migration', 'slab'], other: ['Other', 'tile'], security: ['Security', 'tile'], management: ['Management', 'tile'],
  };
  /** Kinds a piece can send to. A connection is allowed when either end lists the other. */
  const RULES = {
    users: ['dns', 'cdn', 'lb', 'gateway', 'fn', 'compute', 'network', 'other'],
    dns: ['cdn', 'lb', 'gateway', 'compute', 'storage', 'network'],
    cdn: ['lb', 'gateway', 'storage', 'compute'],
    lb: ['compute', 'fn'],
    gateway: ['fn', 'compute', 'lb', 'queue', 'integration', 'ai'],
    compute: ['cache', 'db', 'storage', 'queue', 'analytics', 'ai', 'integration'],
    fn: ['cache', 'db', 'storage', 'queue', 'analytics', 'ai', 'integration'],
    queue: ['fn', 'compute', 'analytics', 'integration'],
    storage: ['fn', 'queue', 'analytics', 'ai'],
    db: ['db', 'analytics', 'ai'],
    cache: [],
    network: ['network', 'lb', 'gateway', 'compute', 'fn', 'db', 'cache', 'storage', 'queue', 'cdn'],
    integration: ['integration', 'fn', 'compute', 'storage', 'db', 'queue', 'analytics', 'ai'],
    analytics: ['analytics', 'ai', 'storage', 'db'],
    ai: ['ai'],
    devtools: ['devtools', 'compute', 'fn', 'storage'],
    migration: ['storage', 'db', 'compute', 'network'],
    other: ['compute', 'fn', 'gateway', 'storage', 'db', 'integration', 'ai', 'other'],
    security: [], management: [],
  };
  /** Kinds that attach to any piece. */
  const ANY = ['security', 'management'];
  const LINE_ORDER = ['Compute', 'Containers', 'Storage', 'Databases', 'Networking', 'Integration', 'Security', 'Analytics', 'AI', 'Management', 'Developer tools', 'Migration', 'Other'];
  /** Category names of the icon files that differ from the shared product lines. */
  const LINES = {
    'Networking & Content Delivery': 'Networking', 'Application Integration': 'Integration',
    'Security, Identity & Compliance': 'Security', 'Security and identity': 'Security',
    'Artificial Intelligence': 'AI', 'AI and machine learning': 'AI',
    'Management Tools': 'Management', 'Cloud Financial Management': 'Management', Governance: 'Management',
    'Developer Tools': 'Developer tools', Development: 'Developer tools',
    'Migration & Transfer': 'Migration', 'Data engineering': 'Analytics',
  };
  const LINE_KIND = {
    Compute: 'compute', Containers: 'compute', Storage: 'storage', Databases: 'db', Networking: 'network', Integration: 'integration',
    Security: 'security', Analytics: 'analytics', AI: 'ai', Management: 'management', 'Developer tools': 'devtools', Migration: 'migration', Other: 'other',
  };
  /** Products with a more specific kind than their line. */
  const KIND_IDS = {
    dns: ['route-53', 'az-dns'],
    cdn: ['cloudfront', 'az-front-door'],
    lb: ['elb', 'az-load-balancer', 'az-application-gateway'],
    gateway: ['api-gateway', 'az-api-management', 'gcp-apigee'],
    fn: ['lambda', 'az-functions', 'gcp-cloud-run'],
    cache: ['elasticache', 'az-managed-redis'],
    queue: ['sqs', 'sns', 'eventbridge', 'mq', 'kinesis-data-streams', 'msk', 'az-service-bus', 'az-event-grid', 'az-queue-storage', 'az-event-hubs'],
    migration: ['dms', 'az-database-migration', 'az-migrate', 'az-data-box'],
  };
  const ID_KIND = Object.fromEntries(Object.entries(KIND_IDS).flatMap(([kind, ids]) => ids.map(id => [id, kind])));
  const CLOUD_COLORS = { aws: '#FF9900', azure: '#0078D4', gcp: '#34A853', databricks: '#FF3621', any: '#b9b9be' };
  const USERS = { id: 'users', cloud: 'any', name: 'Users', short: 'Users', line: 'Users', kind: 'users', color: '#77777f', desc: 'People and devices that send requests into your system.' };

  const can = (a, b) => ANY.includes(a) || ANY.includes(b) || RULES[a].includes(b) || RULES[b].includes(a);
  const label = kind => KINDS[kind][0];
  const short = name => {
    const s = name.replace(/^(Amazon|AWS|Azure|Microsoft|Google) /, '');
    return s.length <= 18 ? s : s.slice(0, 17).trimEnd() + '...';
  };

  /** Everything the builder knows about a product id: its icon entry plus line, kind, short name and description. */
  function product(id) {
    if (id === 'users') return USERS;
    const icon = App.productIcons[id];
    const line = LINE_ORDER.includes(icon.category) ? icon.category : LINES[icon.category] || 'Other';
    return { ...icon, id, line, kind: ID_KIND[id] || LINE_KIND[line], short: short(icon.name), desc: App.builderDesc[id] };
  }

  App.builder = {
    KINDS, RULES, LINE_ORDER, CLOUD_COLORS, can, label, product,
    /** Products of one cloud that have a description, in icon file order. */
    products: cloud => Object.keys(App.builderDesc).filter(id => App.productIcons[id]?.cloud === cloud).map(product),
    /** Text list of the kinds a piece can connect to. */
    partners: kind => (ANY.includes(kind) ? ['Any piece'] : Object.keys(KINDS).filter(k => can(kind, k)).map(label)),
  };
})();
