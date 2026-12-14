//! Write the catalog and every credential's content as script files in `data/offline/`,
//! so `index.html` also works when opened straight from disk, without the server.

use crate::db;
use serde_json::Value;
use std::error::Error;
use std::fs;
use std::path::Path;

/// One script per payload: `App.offlineLoaded({...});`, read by `js/loader.js` on `file://` pages.
fn write(path: &Path, data: &Value) -> std::io::Result<()> {
    fs::write(path, format!("App.offlineLoaded({data});\n"))
}

pub fn export(root: &Path) -> Result<(), Box<dyn Error>> {
    let conn = db::open_content(root)?;
    let dir = root.join("data").join("offline");
    fs::create_dir_all(&dir)?;
    let catalog = db::catalog(&conn)?;
    write(&dir.join("catalog.js"), &catalog)?;
    for cert in catalog["certifications"].as_array().unwrap() {
        let id = cert["id"].as_str().unwrap();
        write(&dir.join(format!("content-{id}.js")), &db::content(&conn, id)?)?;
    }
    Ok(())
}
