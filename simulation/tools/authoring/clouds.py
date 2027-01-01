"""Planned certifications and role paths of Azure, Google Cloud and Databricks. Rows already in content.db are kept as they are there.

Names, codes and pages were read on the official certification pages on 2026-12-02; summaries and paths are our own words.
Usage: uv run --no-project clouds.py               import the catalog and the roles into content.db
       uv run --no-project clouds.py ready <id>    release a finished certification (needs its video and a code)
"""
import json
import sys

import pj
from micro import load

MS = "https://learn.microsoft.com/en-us/credentials/certifications/"
GC = "https://cloud.google.com/learn/certification/"
DB = "https://www.databricks.com/learn/certification/"

# level: (exam code, name, page, summary[, badge text])
AZURE = {
    "Business": [
        ("AB-731", "AI Transformation Leader", "ai-transformation-leader", "Lead AI adoption with Microsoft 365 Copilot and Microsoft Foundry, without writing code.", "AI Leader")],
    "Fundamentals": [
        ("AZ-900", "Azure Fundamentals", "azure-fundamentals", "Cloud concepts, core Azure services, management and governance."),
        ("AI-901", "Azure AI Fundamentals", "azure-ai-fundamentals", "AI concepts and the Azure services to build AI solutions."),
        ("DP-900", "Azure Data Fundamentals", "azure-data-fundamentals", "Relational, non-relational and analytics data on Azure."),
        ("SC-900", "Security, Compliance, and Identity Fundamentals", "security-compliance-and-identity-fundamentals", "Security, compliance and identity concepts in the Microsoft cloud.", "Security Fundamentals")],
    "Associate": [
        ("AZ-104", "Azure Administrator Associate", "azure-administrator", "Run identities, storage, compute, networks and monitoring on Azure."),
        ("AZ-700", "Azure Network Engineer Associate", "azure-network-engineer-associate", "Design and run Azure networks, load balancing, routing and private access."),
        ("AI-200", "Azure AI Cloud Developer Associate", "azure-ai-cloud-developer-associate", "Build the back end of scalable AI applications on Azure."),
        ("AI-103", "Azure AI Apps and Agents Developer Associate", "azure-ai-apps-and-agents-developer-associate", "Build AI applications and agents with Python and Microsoft Foundry.", "AI Apps and Agents Developer"),
        ("AI-300", "Machine Learning Operations Engineer Associate", "operationalizing-machine-learning-and-generative-ai-solutions", "Automate and run machine learning and generative AI solutions on Azure.", "MLOps Engineer"),
        ("DP-300", "Azure Database Administrator Associate", "azure-database-administrator-associate", "Run SQL Server databases in the cloud, on premises and in between."),
        ("DP-420", "Azure Cosmos DB AI Developer Associate", "azure-cosmos-db-developer-specialty", "Design and tune AI applications on Azure Cosmos DB."),
        ("DP-600", "Fabric Analytics Engineer Associate", "fabric-analytics-engineer-associate", "Build analytics models and reports for a whole company in Microsoft Fabric."),
        ("DP-700", "Fabric Data Engineer Associate", "fabric-data-engineer-associate", "Load, transform and orchestrate data in Microsoft Fabric."),
        ("DP-750", "Azure Databricks Data Engineer Associate", "implementing-data-engineering-solutions-using-azure-databricks", "Model data and run pipelines in Azure Databricks."),
        ("DP-800", "SQL AI Developer Associate", "developing-ai-enabled-database-solutions", "Build databases with AI features on Microsoft SQL platforms."),
        ("PL-300", "Power BI Data Analyst Associate", "data-analyst-associate", "Model, visualize and analyze business data with Power BI."),
        ("SC-200", "Security Operations Analyst Associate", "security-operations-analyst", "Find, investigate and stop threats with Microsoft Sentinel and Defender."),
        ("SC-300", "Identity and Access Administrator Associate", "identity-and-access-administrator", "Run identities, access and their governance with Microsoft Entra."),
        ("SC-500", "Cloud and AI Security Engineer Associate", "cloud-and-ai-security-engineer-associate", "Protect identities, data, applications and AI workloads on Azure.")],
    "Expert": [
        ("AZ-305", "Azure Solutions Architect Expert", "azure-solutions-architect", "Turn business needs into secure, reliable designs on Azure."),
        ("AZ-401", "Agentic DevOps Engineer Expert (beta)", "agentic-devops-engineer-expert", "Design AI-assisted delivery with Azure DevOps and GitHub.", "Agentic DevOps Engineer"),
        ("AI-500", "Multi-Agent AI Solutions Expert", "multi-agent-ai-solutions-expert", "Design and build systems in which several AI agents work together."),
        ("SC-100", "Cybersecurity Architect Expert", "cybersecurity-architect-expert", "Design the security of a whole organization with Microsoft products.")],
    "Specialty": [
        ("AZ-120", "Azure for SAP Workloads Specialty", "azure-for-sap-workloads-specialty", "Plan, migrate and run SAP on Azure."),
        ("AZ-140", "Azure Virtual Desktop Specialty", "azure-virtual-desktop-specialty", "Deliver desktops and remote apps from Azure to any device.")]}
# level: (id and page, name, summary[, badge text])
GCP = {
    "Foundational": [
        ("cloud-digital-leader", "Cloud Digital Leader", "What Google Cloud offers and how it changes a business."),
        ("generative-ai-leader", "Generative AI Leader", "What generative AI can do for an organization, with Google Cloud's products.")],
    "Associate": [
        ("cloud-engineer", "Associate Cloud Engineer", "Deploy, monitor and run projects on Google Cloud."),
        ("data-practitioner", "Associate Data Practitioner", "Prepare, analyze and manage data on Google Cloud."),
        ("associate-google-workspace-administrator", "Associate Google Workspace Administrator", "Run user accounts, services and security in Google Workspace.", "Workspace Admin")],
    "Professional": [
        ("agentic-architect", "Professional Agentic Architect", "Design and run workflows of autonomous AI agents on Google Cloud."),
        ("cloud-architect", "Professional Cloud Architect", "Design secure, scalable solutions that meet business goals."),
        ("cloud-database-engineer", "Professional Cloud Database Engineer", "Design, migrate and run databases on Google Cloud."),
        ("cloud-developer", "Professional Cloud Developer", "Build scalable cloud-native applications."),
        ("data-engineer", "Professional Data Engineer", "Build and run systems that process data for analysis and machine learning."),
        ("cloud-devops-engineer", "Professional Cloud DevOps Engineer", "Deliver software fast and keep services reliable."),
        ("cloud-security-engineer", "Professional Cloud Security Engineer", "Design and run secure workloads and infrastructure."),
        ("cloud-network-engineer", "Professional Cloud Network Engineer", "Design and run VPC networks, hybrid connections and load balancing."),
        ("machine-learning-engineer", "Professional Machine Learning Engineer", "Build, deploy and run machine learning and AI models."),
        ("security-operations-engineer", "Professional Security Operations Engineer", "Detect, investigate and answer threats to workloads and infrastructure.")]}
DATABRICKS = {
    "Associate": [
        ("data-analyst-associate", "Databricks Certified Data Analyst Associate", "Query data with SQL and build dashboards on Databricks."),
        ("data-engineer-associate", "Databricks Certified Data Engineer Associate", "Load, transform and schedule data on Databricks."),
        ("machine-learning-associate", "Databricks Certified Machine Learning Associate", "Do the basic machine learning tasks with Databricks and MLflow."),
        ("genai-engineer-associate", "Databricks Certified Generative AI Engineer Associate", "Design, build and deploy applications with language models."),
        ("context-engineer-associate", "Databricks Certified Context Engineer Associate", "Give AI agents the right data, tools and instructions."),
        ("apache-spark-developer-associate", "Databricks Certified Associate Developer for Apache Spark", "Transform data with the Apache Spark DataFrame API.", "Apache Spark Developer")],
    "Professional": [
        ("data-engineer-professional", "Databricks Certified Data Engineer Professional", "Build, secure, test and monitor production pipelines."),
        ("machine-learning-professional", "Databricks Certified Machine Learning Professional", "Run machine learning models in production at scale.")]}

STEPS = ["business", "foundational", "associate", "professional", "deepDive"]
# cloud: (group, id, name, summary, credentials of each step in STEPS order)
ROLES = {
    "azure": [
        ("Architecture", "solutions-architect", "Solutions Architect", "Designs complete solutions on Azure.", ["", "az-900", "az-104", "az-305", "az-700 sc-100"]),
        ("Operations", "administrator", "Cloud Administrator", "Keeps subscriptions, servers, storage and networks running.", ["", "az-900", "az-104", "az-305", "az-140 az-120"]),
        ("Operations", "network-engineer", "Network Engineer", "Connects offices, clouds and applications, and controls the traffic.", ["", "az-900", "az-104 az-700", "az-305", "sc-500"]),
        ("Operations", "devops-engineer", "DevOps Engineer", "Automates the way from code to production.", ["", "az-900", "az-104 ai-200", "az-401", "sc-500"]),
        ("Development", "cloud-developer", "Cloud Developer", "Writes the back end of cloud applications.", ["", "az-900 ai-901", "ai-200", "az-401", "dp-420 dp-800"]),
        ("AI", "ai-engineer", "AI Engineer", "Builds applications and agents on foundation models.", ["", "az-900 ai-901", "ai-103", "ai-500", "ai-200 ai-300"]),
        ("AI", "ml-engineer", "Machine Learning Engineer", "Trains, deploys and runs models.", ["", "az-900 ai-901", "ai-300", "ai-500", "dp-750 ai-103"]),
        ("Data", "data-engineer", "Data Engineer", "Builds the pipelines that bring data to its users.", ["", "az-900 dp-900", "dp-700 dp-750", "", "dp-600 dp-420"]),
        ("Data", "data-analyst", "Data Analyst", "Turns data into reports and answers.", ["", "dp-900", "pl-300 dp-600", "", "dp-700"]),
        ("Data", "database-administrator", "Database Administrator", "Keeps databases fast, safe and available.", ["", "az-900 dp-900", "dp-300 dp-800", "", "dp-420 az-104"]),
        ("Security", "security-engineer", "Security Engineer", "Protects cloud and AI workloads, and stops attacks.", ["", "az-900 sc-900", "sc-500 sc-200", "sc-100", "sc-300 az-700"]),
        ("Security", "identity-administrator", "Identity Administrator", "Decides who can sign in and what they can reach.", ["", "sc-900", "sc-300", "sc-100", "sc-500"]),
        ("Business", "business-leader", "Business Leader", "Decides where a company uses AI and cloud.", ["ab-731", "ai-901 az-900", "", "", "dp-900 sc-900"])],
    "gcp": [
        ("Architecture", "cloud-architect", "Cloud Architect", "Designs complete solutions on Google Cloud.", ["", "cloud-digital-leader", "cloud-engineer", "cloud-architect", "cloud-network-engineer cloud-security-engineer"]),
        ("Operations", "cloud-engineer", "Cloud Engineer", "Deploys and runs projects on Google Cloud.", ["", "cloud-digital-leader", "cloud-engineer", "cloud-devops-engineer", "cloud-architect"]),
        ("Operations", "network-engineer", "Network Engineer", "Connects networks and applications, and controls the traffic.", ["", "cloud-digital-leader", "cloud-engineer", "cloud-network-engineer", "cloud-security-engineer"]),
        ("Operations", "workspace-administrator", "Workspace Administrator", "Runs mail, files and accounts for a company.", ["", "cloud-digital-leader", "associate-google-workspace-administrator", "", "cloud-security-engineer"]),
        ("Development", "cloud-developer", "Cloud Developer", "Builds cloud-native applications.", ["", "cloud-digital-leader", "cloud-engineer", "cloud-developer", "cloud-devops-engineer cloud-database-engineer"]),
        ("AI", "ai-engineer", "AI Engineer", "Builds agents and applications on foundation models.", ["", "generative-ai-leader", "cloud-engineer", "agentic-architect", "machine-learning-engineer cloud-developer"]),
        ("AI", "ml-engineer", "Machine Learning Engineer", "Trains, deploys and runs models.", ["", "generative-ai-leader", "data-practitioner", "machine-learning-engineer", "data-engineer agentic-architect"]),
        ("Data", "data-engineer", "Data Engineer", "Builds the pipelines that bring data to its users.", ["", "cloud-digital-leader", "data-practitioner", "data-engineer", "cloud-database-engineer machine-learning-engineer"]),
        ("Data", "database-engineer", "Database Engineer", "Designs, moves and runs databases.", ["", "cloud-digital-leader", "cloud-engineer data-practitioner", "cloud-database-engineer", "data-engineer"]),
        ("Security", "security-engineer", "Security Engineer", "Protects workloads, and finds and stops attacks.", ["", "cloud-digital-leader", "cloud-engineer", "cloud-security-engineer security-operations-engineer", "cloud-network-engineer"]),
        ("Business", "business-leader", "Business Leader", "Decides where a company uses AI and cloud.", ["", "generative-ai-leader cloud-digital-leader", "", "", "data-practitioner"])],
    "databricks": [
        ("Data", "data-engineer", "Data Engineer", "Builds the pipelines that bring data to its users.", ["", "", "data-engineer-associate", "data-engineer-professional", "apache-spark-developer-associate"]),
        ("Data", "data-analyst", "Data Analyst", "Answers questions with SQL and dashboards.", ["", "", "data-analyst-associate", "", "data-engineer-associate"]),
        ("Data", "spark-developer", "Spark Developer", "Writes Spark programs for large data.", ["", "", "apache-spark-developer-associate data-engineer-associate", "data-engineer-professional", ""]),
        ("AI", "ml-engineer", "Machine Learning Engineer", "Trains, deploys and runs models.", ["", "", "machine-learning-associate", "machine-learning-professional", "genai-engineer-associate data-engineer-associate"]),
        ("AI", "genai-engineer", "Generative AI Engineer", "Builds applications and agents on language models.", ["", "", "genai-engineer-associate context-engineer-associate", "machine-learning-professional", "data-engineer-associate"])]}
PREFIX = {"azure": "", "gcp": "gcp-", "databricks": "dbx-"}


def entry(cloud, level, cid, name, page, summary, badge=(), **more):
    return {"id": cid, "cloud": cloud, "type": "certification", "level": level, "name": name, "status": "planned", "summary": summary, "page": page,
            **({"badge": badge[0]} if badge else {}), **more}


def planned():
    """Catalog rows of the three clouds."""
    rows = [entry("azure", lv, code.lower(), name, f"{MS}{page}/", text, badge, code=code) for lv, cs in AZURE.items() for code, name, page, text, *badge in cs]
    for cloud, base, table in (("gcp", GC, GCP), ("databricks", DB, DATABRICKS)):
        rows += [entry(cloud, lv, PREFIX[cloud] + page, name, base + page, text, badge) for lv, cs in table.items() for page, name, text, *badge in cs]
    return rows


def roles():
    """Role rows of the three clouds."""
    return [{"id": f"{cloud}-{rid}", "cloud": cloud, "group": group, "name": name, "summary": text,
             "steps": [{"step": s, "items": [PREFIX[cloud] + i for i in items.split()]} for s, items in zip(STEPS, steps) if items]}
            for cloud, rs in ROLES.items() for group, rid, name, text, steps in rs]


def merged(table, new):
    """Rows in content.db in their order, then the new ones. A planned row is rewritten, a ready one is kept."""
    old = [json.loads(j) for (j,) in pj.db().execute(f"SELECT json FROM {table} ORDER BY pos")]
    fresh = {r["id"]: r for r in new}
    kept = [r if r.get("status") == "ready" else fresh.get(r["id"], r) for r in old]
    ids = {r["id"] for r in old}
    return kept + [r for r in new if r["id"] not in ids]


def release(cid):
    """Set the row of a certification to ready, with its video."""
    rows = [json.loads(j) for (j,) in pj.db().execute("SELECT json FROM certifications ORDER BY pos")]
    row = next(r for r in rows if r["id"] == cid)
    media = {"video": f"video/{cid}-explainer.mp4", "poster": f"video/{cid}-explainer.jpg"}
    row.setdefault("code", json.loads(pj.db().execute("SELECT json FROM guides WHERE cert=?", (cid,)).fetchone()[0])["code"])
    assert row["code"] and all((pj.SITE / f).is_file() for f in media.values()), media
    row.update(status="ready", **media)
    load("", "certifications", "addCertifications", rows)


def main():
    certs, paths = planned(), roles()
    unused = {c["id"] for c in certs} - {i for r in paths for s in r["steps"] for i in s["items"]}
    assert not unused, f"in no role path: {unused}"
    load("", "certifications", "addCertifications", merged("certifications", certs))
    load("", "roles", "addRoles", merged("roles", paths))


if __name__ == "__main__":
    release(sys.argv[2]) if sys.argv[1:2] == ["ready"] else main()
