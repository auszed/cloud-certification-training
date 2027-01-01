/* The clouds on the first menu. Their colors are the [data-cloud] blocks in style.css, their icons js/<id>-icons.js. */
App.clouds = [
  {
    id: 'aws', name: 'AWS', company: 'AWS', fullName: 'Amazon Web Services', sprite: 'crates',
    summary: 'Cloud, AI, data and security certifications, and hands-on microcredentials.',
    levels: ['Business', 'Foundational', 'Associate', 'Professional', 'Specialty', 'Microcredential'],
    nameParts: /^AWS (Certified )?| Demonstrated$/g,
    report: 'As on the real score report, a section "Meets competencies" at 70% or more. Scoring is compensatory.',
    docs: 'https://docs.aws.amazon.com/', training: 'AWS Skill Builder', practice: 'take the AWS Certification Official Practice Exam on Skill Builder',
  },
  {
    id: 'azure', name: 'Azure', company: 'Microsoft', fullName: 'Microsoft Azure', sprite: 'tower',
    summary: 'Azure, Fabric, AI and security certifications from Microsoft.',
    levels: ['Business', 'Fundamentals', 'Associate', 'Expert', 'Specialty'],
    steps: { foundational: 'Fundamentals', professional: 'Expert or specialty' },
    nameParts: / (Associate|Expert|Specialty)$/g,
    report: 'The real score report shows a bar per skill area, without percentages. Here an area "Meets competencies" at 70% or more, which is our own limit.',
    docs: 'https://learn.microsoft.com/en-us/', training: 'Microsoft Learn', practice: 'take the free practice assessment on Microsoft Learn',
  },
  {
    id: 'gcp', name: 'Google Cloud', company: 'Google', fullName: 'Google Cloud', sprite: 'planet',
    iconTile: true, // Google's icons are thin lines, so diagrams put a white tile behind them
    summary: 'Cloud, data, AI and security certifications from Google.',
    levels: ['Foundational', 'Associate', 'Professional'],
    steps: { professional: 'Professional' },
    nameParts: /^(Associate|Professional) /g,
    report: 'Here a domain "Meets competencies" at 70% or more, which is our own limit.',
    docs: 'https://docs.cloud.google.com/', training: 'Google Skills', practice: 'answer the official sample questions on the exam page',
  },
  {
    id: 'databricks', name: 'Databricks', company: 'Databricks', fullName: 'Databricks', sprite: 'lakehouse',
    summary: 'Data engineering, analytics, machine learning and generative AI on Databricks.',
    levels: ['Associate', 'Professional'],
    steps: { professional: 'Professional' },
    nameParts: /^Databricks Certified | (Associate|Professional)$/g,
    report: 'Here a domain "Meets competencies" at 70% or more, which is our own limit.',
    docs: 'https://docs.databricks.com/aws/en/', training: 'Databricks Academy', practice: 'answer the sample questions in the official exam guide',
  },
];

App.cloudById = id => App.clouds.find(c => c.id === id);

/** The cloud of the open page (set by the router), or undefined on the cloud menu. */
App.cloud = () => App.cloudById(App.cloudId);

/** Credentials of one cloud, in catalog order. */
App.cloudCerts = id => App.certifications.filter(c => c.cloud === id);

/** Product icons of all clouds by id: {cloud, name, category, color}. Each js/<cloud>-icons.js adds its own. */
App.productIcons = {};
App.addProductIcons = function (cloud, icons) {
  for (const [id, icon] of Object.entries(icons)) App.productIcons[id] = { cloud, ...icon };
};
App.iconUrl = id => `assets/${App.productIcons[id].cloud}-icons/${id}.svg`;

/** Icon id for a project node: its own, else its library entry's. */
App.nodeIcon = n => n.icon || App.library[n.service]?.icon || null;
