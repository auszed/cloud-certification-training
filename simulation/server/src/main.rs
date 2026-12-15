//! `sim`: content database tools and the local web server for the certification simulator.
//!
//! Run from the `simulation/` folder:
//!   sim import --cert <id> <file.js>.. add or update generated content files, then export
//!   sim export                         write data/offline/ so index.html opens without the server
//!   sim stats                          row counts per credential and kind
//!   sim serve [--port 8000] [--host 127.0.0.1] [--progress data/progress.db]
//!                                      serve the site and the API

use sim::{api, db, export, import};
use std::error::Error;
use std::path::Path;

const USAGE: &str =
    "usage: sim import --cert <id> <file.js>... | export | stats | serve [--port 8000] [--host 127.0.0.1] [--progress data/progress.db]";

/// The value after `name` in the arguments, if given.
fn flag<'a>(args: &'a [String], name: &str) -> Option<&'a str> {
    args.iter().position(|a| a == name).and_then(|i| args.get(i + 1)).map(String::as_str)
}

#[tokio::main]
async fn main() -> Result<(), Box<dyn Error>> {
    let args: Vec<String> = std::env::args().skip(1).collect();
    let root = Path::new(".");
    match args.first().map(String::as_str) {
        Some("import") if args.len() > 3 && args[1] == "--cert" => {
            import::import(root, &args[2], &args[3..])?;
            export::export(root)?;
        }
        Some("export") => export::export(root)?,
        Some("stats") => {
            for (cert, kind, n) in db::stats(&db::open_content(root)?)? {
                println!("{:<20} {:<15} {n}", if cert.is_empty() { "(shared)" } else { &cert }, kind);
            }
        }
        Some("serve") => {
            let port = flag(&args, "--port").unwrap_or("8000").parse()?;
            let host = flag(&args, "--host").unwrap_or("127.0.0.1");
            let progress = flag(&args, "--progress").unwrap_or("data/progress.db");
            api::serve(root, host, port, Path::new(progress)).await?;
        }
        _ => eprintln!("{USAGE}"),
    }
    Ok(())
}
