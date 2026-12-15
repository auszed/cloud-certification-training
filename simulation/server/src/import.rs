//! Load `fn([...]);` content files (the format the generators write) into content.db.

use crate::db;
use rusqlite::Transaction;
use serde_json::Value;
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
        "addLabs" => "lab",
        "addCases" => "case",
        "addCodeDrills" => "code",
        other => return Err(format!("unknown content function {other}").into()),
    };
    for item in list(value) {
        db::put_item(tx, cert, kind, pos, item)?;
        if kind == "project" || kind == "explainer" {
            db::delete_item(tx, cert, &format!("{kind}_stub"), item["id"].as_str().unwrap_or_default())?;
        }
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
