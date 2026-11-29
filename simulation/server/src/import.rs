//! Load `fn([...]);` content files (the format the generators write) into content.db.

use crate::db;
use rusqlite::{Connection, Transaction};
use serde_json::Value;
use std::collections::{BTreeMap, BTreeSet};
use std::error::Error;
use std::fs;
use std::path::Path;

type Res<T> = Result<T, Box<dyn Error>>;

/// Split `addQuestions([...]);` into its function name and JSON value.
pub fn parse(text: &str) -> Res<(String, Value)> {
    let open = text.find('(').ok_or("no '(' in content file")?;
    let close = text.rfind(')').ok_or("no ')' in content file")?;
    let name = text[..open].trim().to_string();
    Ok((name, serde_json::from_str(&text[open + 1..close])?))
}

fn list(value: &Value) -> &[Value] {
    value.as_array().map(Vec::as_slice).unwrap_or_default()
}

/// Store one parsed file for `cert` ('' for shared files). Returns the next free position.
fn store(tx: &Transaction, cert: &str, name: &str, value: &Value, mut pos: i64) -> Res<i64> {
    let kind = match name {
        "setGuide" => {
            db::put_guide(tx, cert, value)?;
            return Ok(pos);
        }
        "addCertifications" | "addRoles" => {
            let table = if name == "addRoles" { "roles" } else { "certifications" };
            for (i, entry) in list(value).iter().enumerate() {
                db::put_entry(tx, table, i as i64, entry)?;
            }
            return Ok(pos);
        }
        "addQuestions" => {
            for q in list(value) {
                db::put_question(tx, cert, pos, q)?;
                pos += 1;
            }
            return Ok(pos);
        }
        "addVisuals" => "visual",
        "addLibrary" => "library",
        "addLessons" => "lesson",
        "addExplainers" => "explainer",
        "addExplainerStubs" => "explainer_stub",
        "addProjects" => "project",
        "addProjectStubs" => "project_stub",
        other => return Err(format!("unknown content function {other}").into()),
    };
    for item in list(value) {
        db::put_item(tx, cert, kind, pos, item)?;
        pos += 1;
    }
    Ok(pos)
}

/// Upsert files into an existing content.db (the workflow for new batches).
pub fn import(root: &Path, cert: &str, files: &[String]) -> Res<()> {
    let mut conn = db::open_content(root)?;
    let mut pos = db::next_pos(&conn)?;
    let tx = conn.transaction()?;
    for file in files {
        let (name, value) = parse(&fs::read_to_string(file)?)?;
        pos = store(&tx, cert, &name, &value, pos)?;
        println!("{file}: {name} ({} entries)", list(&value).len().max(1));
    }
    tx.commit()?;
    Ok(())
}

/// Read `App.manifests['id'] = ['a.js', ...];` blocks from data/manifest.js.
fn manifests(text: &str) -> BTreeMap<String, Vec<String>> {
    let mut out = BTreeMap::new();
    for block in text.split("App.manifests['").skip(1) {
        let (id, rest) = block.split_once("']").expect("manifest id");
        let body = &rest[..rest.find("];").expect("manifest list end")];
        let files = body.split('\'').skip(1).step_by(2).map(String::from).collect();
        out.insert(id.to_string(), files);
    }
    out
}

/// Build content.db from scratch out of data/manifest.js, certifications.js and roles.js, in load order.
pub fn migrate(root: &Path) -> Res<()> {
    let data = root.join("data");
    let path = db::content_path(root);
    if path.exists() {
        fs::remove_file(&path)?;
    }
    let mut conn = Connection::open(&path)?;
    db::create_schema(&conn)?;
    let manifests = manifests(&fs::read_to_string(data.join("manifest.js"))?);
    let mut uses: BTreeMap<&str, usize> = BTreeMap::new();
    for files in manifests.values() {
        for f in files {
            *uses.entry(f).or_default() += 1;
        }
    }
    let tx = conn.transaction()?;
    for f in ["certifications.js", "roles.js"] {
        let (name, value) = parse(&fs::read_to_string(data.join(f))?)?;
        store(&tx, "", &name, &value, 0)?;
    }
    let (mut pos, mut done) = (0, BTreeSet::new());
    for (cert, files) in &manifests {
        for f in files {
            if !done.insert(f.as_str()) {
                continue;
            }
            let owner = if uses[f.as_str()] > 1 { "" } else { cert.as_str() };
            let (name, value) = parse(&fs::read_to_string(data.join(f))?)?;
            pos = store(&tx, owner, &name, &value, pos)?;
        }
    }
    tx.commit()?;
    report_unlisted(&data, &done)?;
    Ok(())
}

/// Print data files that no manifest lists, so nothing is dropped silently.
fn report_unlisted(data: &Path, listed: &BTreeSet<&str>) -> Res<()> {
    let known = ["manifest.js", "certifications.js", "roles.js"];
    let mut stack = vec![data.to_path_buf()];
    while let Some(dir) = stack.pop() {
        for entry in fs::read_dir(dir)? {
            let p = entry?.path();
            if p.is_dir() {
                stack.push(p);
                continue;
            }
            let rel = p.strip_prefix(data)?.to_string_lossy().replace('\\', "/");
            if rel.ends_with(".js") && !listed.contains(rel.as_str()) && !known.contains(&rel.as_str()) {
                println!("not in any manifest: data/{rel}");
            }
        }
    }
    Ok(())
}
