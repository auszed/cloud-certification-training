/* The clouds on the first menu. Their colors are the [data-cloud] blocks in style.css, their icons js/<id>-icons.js. */
App.clouds = [
  {
    id: 'aws', name: 'AWS', fullName: 'Amazon Web Services', sprite: 'crates',
    summary: 'Cloud, AI, data and security certifications, and hands-on microcredentials.',
    levels: ['Business', 'Foundational', 'Associate', 'Professional', 'Specialty', 'Microcredential'],
    nameParts: /^AWS (Certified )?| Demonstrated$/g,
  },
  {
    id: 'azure', name: 'Azure', fullName: 'Microsoft Azure', sprite: 'tower',
    summary: 'Azure, Fabric, AI and security certifications from Microsoft.',
    levels: ['Business', 'Fundamentals', 'Associate', 'Expert', 'Specialty'],
    steps: { foundational: 'Fundamentals', professional: 'Expert or specialty' },
    nameParts: / (Associate|Expert|Specialty)$/g,
  },
  {
    id: 'gcp', name: 'Google Cloud', fullName: 'Google Cloud', sprite: 'planet',
    summary: 'Cloud, data, AI and security certifications from Google.',
    levels: ['Foundational', 'Associate', 'Professional'],
    nameParts: /^(Associate|Professional) /g,
  },
  {
    id: 'databricks', name: 'Databricks', fullName: 'Databricks', sprite: 'lakehouse',
    summary: 'Data engineering, analytics, machine learning and generative AI on Databricks.',
    levels: ['Associate', 'Professional'],
    nameParts: /^Databricks Certified | (Associate|Professional)$/g,
  },
];

App.cloudById = id => App.clouds.find(c => c.id === id);

/** The cloud of the open page (set by the router), or undefined on the cloud menu. */
App.cloud = () => App.cloudById(App.cloudId);

/** Credentials of one cloud, in catalog order. */
App.cloudCerts = id => App.certifications.filter(c => c.cloud === id);
