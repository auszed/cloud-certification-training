//! HTTP routes: the JSON API over the two databases, and the static site with caching disabled.

use crate::db;
use axum::extract::{Path as UrlPath, State};
use axum::http::{HeaderValue, StatusCode, header};
use axum::routing::get;
use axum::{Json, Router};
use rusqlite::Connection;
use serde_json::Value;
use std::path::Path;
use std::sync::{Arc, Mutex};
use tower_http::services::ServeDir;
use tower_http::set_header::SetResponseHeaderLayer;

pub struct Dbs {
    pub content: Mutex<Connection>,
    pub progress: Mutex<Connection>,
}

type Shared = State<Arc<Dbs>>;
type Reply<T> = Result<T, (StatusCode, String)>;

fn fail(e: rusqlite::Error) -> (StatusCode, String) {
    (StatusCode::INTERNAL_SERVER_ERROR, e.to_string())
}

async fn catalog(State(dbs): Shared) -> Reply<Json<Value>> {
    db::catalog(&dbs.content.lock().unwrap()).map(Json).map_err(fail)
}

async fn content(State(dbs): Shared, UrlPath(cert): UrlPath<String>) -> Reply<Json<Value>> {
    db::content(&dbs.content.lock().unwrap(), &cert).map(Json).map_err(fail)
}

async fn progress(State(dbs): Shared) -> Reply<Json<Value>> {
    db::all_progress(&dbs.progress.lock().unwrap()).map(Json).map_err(fail)
}

async fn put_progress(State(dbs): Shared, UrlPath(key): UrlPath<String>, body: String) -> Reply<StatusCode> {
    db::put_progress(&dbs.progress.lock().unwrap(), &key, &body).map_err(fail)?;
    Ok(StatusCode::NO_CONTENT)
}

async fn delete_progress(State(dbs): Shared, UrlPath(key): UrlPath<String>) -> Reply<StatusCode> {
    db::delete_progress(&dbs.progress.lock().unwrap(), &key).map_err(fail)?;
    Ok(StatusCode::NO_CONTENT)
}

/// The whole app: API routes, then static files from `root` for every other path.
pub fn app(root: &Path, content_db: Connection, progress_db: Connection) -> Router {
    let dbs = Arc::new(Dbs { content: Mutex::new(content_db), progress: Mutex::new(progress_db) });
    Router::new()
        .route("/api/catalog", get(catalog))
        .route("/api/content/{cert}", get(content))
        .route("/api/progress", get(progress))
        .route("/api/progress/{key}", axum::routing::put(put_progress).delete(delete_progress))
        .with_state(dbs)
        .fallback_service(ServeDir::new(root))
        .layer(SetResponseHeaderLayer::overriding(header::CACHE_CONTROL, HeaderValue::from_static("no-store")))
}

/// Serve the site and API on `host:port`, saving progress to `progress`.
pub async fn serve(root: &Path, host: &str, port: u16, progress: &Path) -> Result<(), Box<dyn std::error::Error>> {
    let app = app(root, db::open_content(root)?, db::open_progress_file(progress)?);
    let listener = tokio::net::TcpListener::bind((host, port)).await?;
    println!("Serving on http://localhost:{port} (listening on {host})");
    axum::serve(listener, app).await?;
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    use axum::body::Body;
    use axum::http::Request;
    use http_body_util::BodyExt;
    use tower::ServiceExt;

    fn root() -> std::path::PathBuf {
        Path::new(env!("CARGO_MANIFEST_DIR")).join("..")
    }

    fn test_app() -> Router {
        let progress = Connection::open_in_memory().unwrap();
        db::init_progress(&progress).unwrap();
        app(&root(), db::open_content(&root()).unwrap(), progress)
    }

    async fn call(app: &Router, req: Request<Body>) -> (StatusCode, axum::http::HeaderMap, Vec<u8>) {
        let res = app.clone().oneshot(req).await.unwrap();
        let (parts, body) = res.into_parts();
        (parts.status, parts.headers, body.collect().await.unwrap().to_bytes().to_vec())
    }

    fn get(uri: &str) -> Request<Body> {
        Request::get(uri).body(Body::empty()).unwrap()
    }

    #[tokio::test]
    async fn content_counts() {
        let app = test_app();
        let (_, _, body) = call(&app, get("/api/catalog")).await;
        let cat: Value = serde_json::from_slice(&body).unwrap();
        assert_eq!(cat["certifications"].as_array().unwrap().len(), 71);
        assert_eq!(cat["roles"].as_array().unwrap().len(), 59);
        for (cert, n) in [("mla-c02", 589), ("cloud-practitioner", 352), ("ai-practitioner", 276)] {
            let (status, _, body) = call(&app, get(&format!("/api/content/{cert}"))).await;
            let c: Value = serde_json::from_slice(&body).unwrap();
            assert_eq!(status, StatusCode::OK);
            assert_eq!(c["questions"].as_array().unwrap().len(), n, "{cert}");
            assert!(c["guide"].is_object(), "{cert} guide");
            assert!(c["labs"].as_array().unwrap().is_empty(), "{cert} labs");
            assert!(!c["library"].as_array().unwrap().is_empty(), "{cert} library");
            assert!(c["codeDrills"].is_array(), "{cert} code drills");
        }
    }

    #[tokio::test]
    async fn other_clouds_do_not_get_aws_pages() {
        let (_, _, body) = call(&test_app(), get("/api/content/az-700")).await;
        let c: Value = serde_json::from_slice(&body).unwrap();
        assert!(!c["library"].as_array().unwrap().is_empty());
        assert!(c["library"].as_array().unwrap().iter().all(|x| x["id"].as_str().unwrap().starts_with("az-")));
        let (_, _, body) = call(&test_app(), get("/api/content/gcp-cloud-engineer")).await;
        let c: Value = serde_json::from_slice(&body).unwrap();
        assert!(c["visuals"].as_array().unwrap().is_empty());
    }

    #[tokio::test]
    async fn progress_round_trip() {
        let app = test_app();
        let put = Request::put("/api/progress/examSim.cert").body(Body::from("mla-c02")).unwrap();
        assert_eq!(call(&app, put).await.0, StatusCode::NO_CONTENT);
        let (_, _, body) = call(&app, get("/api/progress")).await;
        assert_eq!(serde_json::from_slice::<Value>(&body).unwrap()["examSim.cert"], "mla-c02");
        let del = Request::delete("/api/progress/examSim.cert").body(Body::empty()).unwrap();
        call(&app, del).await;
        let (_, _, body) = call(&app, get("/api/progress")).await;
        assert_eq!(serde_json::from_slice::<Value>(&body).unwrap(), serde_json::json!({}));
    }

    #[tokio::test]
    async fn static_range_and_no_store() {
        let app = test_app();
        let req = Request::get("/video/mla-c02-explainer.mp4").header("Range", "bytes=0-99").body(Body::empty()).unwrap();
        let (status, headers, body) = call(&app, req).await;
        assert_eq!(status, StatusCode::PARTIAL_CONTENT);
        assert_eq!(body.len(), 100);
        assert_eq!(headers["cache-control"], "no-store");
        let (status, _, _) = call(&app, get("/index.html")).await;
        assert_eq!(status, StatusCode::OK);
    }
}
