-- Schema of data/content.db (reference; the database is committed and changed with `sim import`).
-- Content of all credentials. Each row keeps the full object in `json`; the other columns are for queries and order.
CREATE TABLE certifications(id TEXT PRIMARY KEY, pos INTEGER NOT NULL, json TEXT NOT NULL);
CREATE TABLE roles(id TEXT PRIMARY KEY, pos INTEGER NOT NULL, json TEXT NOT NULL);
CREATE TABLE guides(cert TEXT PRIMARY KEY, json TEXT NOT NULL);
CREATE TABLE questions(
  id TEXT PRIMARY KEY,
  cert TEXT NOT NULL,
  pos INTEGER NOT NULL,
  skill TEXT NOT NULL,
  type TEXT NOT NULL,
  question TEXT NOT NULL,
  json TEXT NOT NULL
);
CREATE INDEX questions_cert_skill ON questions(cert, skill);
-- kind: visual, library, lesson, explainer, explainer_stub, project, project_stub, lab, case (the scenario of a case study; its questions name it in "case"). Shared by all credentials of a cloud: cert '' for AWS, else the cloud id (azure, gcp, databricks).
CREATE TABLE items(
  cert TEXT NOT NULL,
  kind TEXT NOT NULL,
  id TEXT NOT NULL,
  pos INTEGER NOT NULL,
  json TEXT NOT NULL,
  PRIMARY KEY (cert, kind, id)
);
