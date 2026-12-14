//! The simulator's server library: content database, import, and the HTTP app.
//! Used by the `sim` command and by the desktop app in `src-tauri/`.

pub mod api;
pub mod db;
pub mod export;
pub mod import;
