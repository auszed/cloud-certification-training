//! Desktop app: runs the simulator's server on a free local port and opens a window on it.

use sim::{api, db};
use std::error::Error;
use tauri::{App, Manager, WebviewUrl, WebviewWindowBuilder};

/// Start the axum app on 127.0.0.1 with a free port and return that port.
fn start_server(app: &App) -> Result<u16, Box<dyn Error>> {
    let site = app.path().resource_dir()?.join("site");
    let data = app.path().app_data_dir()?;
    std::fs::create_dir_all(&data)?;
    let router = api::app(&site, db::open_content(&site)?, db::open_progress_file(&data.join("progress.db"))?);

    let listener = std::net::TcpListener::bind("127.0.0.1:0")?;
    listener.set_nonblocking(true)?;
    let port = listener.local_addr()?.port();
    tauri::async_runtime::spawn(async move {
        let listener = tokio::net::TcpListener::from_std(listener).unwrap();
        axum::serve(listener, router).await.unwrap();
    });
    Ok(port)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            let port = start_server(app)?;
            let url = format!("http://127.0.0.1:{port}/").parse()?;
            WebviewWindowBuilder::new(app, "main", WebviewUrl::External(url))
                .title("Certification Simulation")
                .inner_size(1280.0, 800.0)
                .build()?;
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running the app");
}
