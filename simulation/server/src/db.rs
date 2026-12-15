//! SQLite access: content.db (all credentials' content) and progress.db (the learner's saved state).

use rusqlite::{Connection, OptionalExtension, Transaction, params};
use serde_json::{Map, Value, json};
use std::path::Path;

/// Item kinds stored in the `items` table, with the key the front end expects in the content payload.
pub const KINDS: [(&str, &str); 10] = [
    ("visual", "visuals"),
    ("library", "library"),
    ("lesson", "lessons"),
    ("explainer", "explainers"),
    ("explainer_stub", "explainerStubs"),
    ("project", "projects"),
    ("project_stub", "projectStubs"),
    ("lab", "labs"),
    ("case", "cases"),
    ("code", "codeDrills"),
];

pub fn content_path(root: &Path) -> std::path::PathBuf {
    root.join("data").join("content.db")
}

pub fn open_content(root: &Path) -> rusqlite::Result<Connection> {
    Connection::open(content_path(root))
}

/// Open `root/data/progress.db`, creating its single table on first use.
pub fn open_progress(root: &Path) -> rusqlite::Result<Connection> {
    open_progress_file(&root.join("data").join("progress.db"))
}

/// Open a progress database at any path, creating its single table on first use.
pub fn open_progress_file(path: &Path) -> rusqlite::Result<Connection> {
    let conn = Connection::open(path)?;
    init_progress(&conn)?;
    Ok(conn)
}

pub fn init_progress(conn: &Connection) -> rusqlite::Result<()> {
    conn.execute_batch("CREATE TABLE IF NOT EXISTS progress(key TEXT PRIMARY KEY, value TEXT NOT NULL, updated INTEGER NOT NULL);")
}

fn text(v: &Value, key: &str) -> String {
    v[key].as_str().unwrap_or_default().to_string()
}

/// Insert or update a question; an existing question keeps its position.
pub fn put_question(tx: &Transaction, cert: &str, pos: i64, q: &Value) -> rusqlite::Result<()> {
    tx.execute(
        "INSERT INTO questions(id, cert, pos, skill, type, question, json) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)
         ON CONFLICT(id) DO UPDATE SET cert = excluded.cert, skill = excluded.skill, type = excluded.type,
           question = excluded.question, json = excluded.json",
        params![text(q, "id"), cert, pos, text(q, "skill"), text(q, "type"), text(q, "question"), q.to_string()],
    )?;
    Ok(())
}

/// Insert or update one item of a kind such as `visual` or `project`; an existing item keeps its position.
pub fn put_item(tx: &Transaction, cert: &str, kind: &str, pos: i64, item: &Value) -> rusqlite::Result<()> {
    tx.execute(
        "INSERT INTO items(cert, kind, id, pos, json) VALUES (?1, ?2, ?3, ?4, ?5)
         ON CONFLICT(cert, kind, id) DO UPDATE SET json = excluded.json",
        params![cert, kind, text(item, "id"), pos, item.to_string()],
    )?;
    Ok(())
}

/// Remove one item, for example the stub of a project that is now built.
pub fn delete_item(tx: &Transaction, cert: &str, kind: &str, id: &str) -> rusqlite::Result<()> {
    tx.execute("DELETE FROM items WHERE cert = ?1 AND kind = ?2 AND id = ?3", params![cert, kind, id])?;
    Ok(())
}

pub fn put_guide(tx: &Transaction, cert: &str, guide: &Value) -> rusqlite::Result<()> {
    tx.execute(
        "INSERT INTO guides(cert, json) VALUES (?1, ?2) ON CONFLICT(cert) DO UPDATE SET json = excluded.json",
        params![cert, guide.to_string()],
    )?;
    Ok(())
}

/// Insert or update a row of `certifications` or `roles`.
pub fn put_entry(tx: &Transaction, table: &str, pos: i64, entry: &Value) -> rusqlite::Result<()> {
    let sql = format!("INSERT INTO {table}(id, pos, json) VALUES (?1, ?2, ?3) ON CONFLICT(id) DO UPDATE SET json = excluded.json");
    tx.execute(&sql, params![text(entry, "id"), pos, entry.to_string()])?;
    Ok(())
}

/// Next free position, so imported rows load after existing ones.
pub fn next_pos(conn: &Connection) -> rusqlite::Result<i64> {
    conn.query_row(
        "SELECT 1 + MAX(COALESCE((SELECT MAX(pos) FROM questions), -1), COALESCE((SELECT MAX(pos) FROM items), -1))",
        [],
        |r| r.get(0),
    )
}

/// Parse the `json` column of every row a query returns.
fn json_rows(conn: &Connection, sql: &str, args: impl rusqlite::Params) -> rusqlite::Result<Vec<Value>> {
    let mut stmt = conn.prepare(sql)?;
    let rows = stmt.query_map(args, |r| r.get::<_, String>(0))?;
    rows.map(|s| Ok(serde_json::from_str(&s?).expect("valid JSON in content.db"))).collect()
}

pub fn catalog(conn: &Connection) -> rusqlite::Result<Value> {
    Ok(json!({
        "certifications": json_rows(conn, "SELECT json FROM certifications ORDER BY pos", [])?,
        "roles": json_rows(conn, "SELECT json FROM roles ORDER BY pos", [])?,
    }))
}

/// One kind of item of a credential, after the items its cloud shares: cert '' for AWS, the cloud id for the others.
const ITEMS_SQL: &str = "SELECT json FROM items WHERE kind = ?1 AND cert IN (?2,
    (SELECT REPLACE(json_extract(json, '$.cloud'), 'aws', '') FROM certifications WHERE id = ?2)) ORDER BY cert = ?2, pos";

/// Everything one credential needs: its guide, questions and items.
pub fn content(conn: &Connection, cert: &str) -> rusqlite::Result<Value> {
    let guide: Option<String> = conn
        .query_row("SELECT json FROM guides WHERE cert = ?1", [cert], |r| r.get(0))
        .optional()?;
    let mut out = Map::new();
    out.insert("guide".into(), guide.map_or(Value::Null, |g| serde_json::from_str(&g).expect("valid guide JSON")));
    out.insert(
        "questions".into(),
        json_rows(conn, "SELECT json FROM questions WHERE cert = ?1 ORDER BY pos", [cert])?.into(),
    );
    for (kind, key) in KINDS {
        out.insert(key.into(), json_rows(conn, ITEMS_SQL, [kind, cert])?.into());
    }
    Ok(Value::Object(out))
}

/// Row counts per credential and kind, for checks.
pub fn stats(conn: &Connection) -> rusqlite::Result<Vec<(String, String, i64)>> {
    let mut stmt = conn.prepare(
        "SELECT cert, 'question', COUNT(*) FROM questions GROUP BY cert
         UNION ALL SELECT cert, kind, COUNT(*) FROM items GROUP BY cert, kind
         UNION ALL SELECT cert, 'guide', COUNT(*) FROM guides GROUP BY cert
         UNION ALL SELECT '', 'certification', COUNT(*) FROM certifications
         UNION ALL SELECT '', 'role', COUNT(*) FROM roles
         ORDER BY 1, 2",
    )?;
    let rows = stmt.query_map([], |r| Ok((r.get(0)?, r.get(1)?, r.get(2)?)))?;
    rows.collect()
}

pub fn all_progress(conn: &Connection) -> rusqlite::Result<Value> {
    let mut stmt = conn.prepare("SELECT key, value FROM progress")?;
    let rows = stmt.query_map([], |r| Ok((r.get::<_, String>(0)?, r.get::<_, String>(1)?)))?;
    let mut map = Map::new();
    for row in rows {
        let (k, v) = row?;
        map.insert(k, Value::String(v));
    }
    Ok(Value::Object(map))
}

pub fn put_progress(conn: &Connection, key: &str, value: &str) -> rusqlite::Result<()> {
    conn.execute(
        "INSERT INTO progress(key, value, updated) VALUES (?1, ?2, unixepoch())
         ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated = excluded.updated",
        params![key, value],
    )?;
    Ok(())
}

pub fn delete_progress(conn: &Connection, key: &str) -> rusqlite::Result<()> {
    conn.execute("DELETE FROM progress WHERE key = ?1", [key])?;
    Ok(())
}
