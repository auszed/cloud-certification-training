//! `sim`: content database tools and the local web server for the certification simulator.
//!
//! Run from the `simulation/` folder:
//!   sim migrate                        build data/content.db from the data/*.js files
//!   sim import --cert <id> <file.js>.. add or update generated content files
//!   sim stats                          row counts per credential and kind
//!   sim serve [--port 8000]            serve the site and the API on 127.0.0.1

mod api;
mod db;
mod import;

use std::error::Error;
use std::path::Path;

#[tokio::main]
async fn main() -> Result<(), Box<dyn Error>> {
    let args: Vec<String> = std::env::args().skip(1).collect();
    let root = Path::new(".");
    match args.first().map(String::as_str) {
        Some("migrate") => import::migrate(root)?,
        Some("import") if args.len() > 3 && args[1] == "--cert" => import::import(root, &args[2], &args[3..])?,
        Some("stats") => {
            for (cert, kind, n) in db::stats(&db::open_content(root)?)? {
                println!("{:<20} {:<15} {n}", if cert.is_empty() { "(shared)" } else { &cert }, kind);
            }
        }
        Some("serve") => {
            let port = match args.get(1).map(String::as_str) {
                Some("--port") => args[2].parse()?,
                _ => 8000,
            };
            api::serve(root, port).await?;
        }
        _ => eprintln!("usage: sim migrate | import --cert <id> <file.js>... | stats | serve [--port 8000]"),
    }
    Ok(())
}
