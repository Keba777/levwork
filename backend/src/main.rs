use axum::{routing::get, Router};
use std::net::SocketAddr;

mod config;
mod routes;

use config::init_config;
// use routes::application::application_routes;
// use routes::contract::contract_routes;
// use routes::job::job_routes;
// use routes::profile::profile_routes;
use routes::user::user_routes;

#[tokio::main]
async fn main() {
    let state = init_config().await;

    let app = Router::new()
        .route("/", get(|| async { "LevWork Backend is Running!" }))
        .nest("/api", user_routes())
        // .nest("/api", job_routes())
        // .nest("/api", contract_routes())
        // .nest("/api", application_routes())
        // .nest("/api", profile_routes())
        .with_state(state);

    let addr = SocketAddr::from(([0, 0, 0, 0], 8000));
    println!("🚀 Server listening on http://{}", addr);

    let listener = tokio::net::TcpListener::bind(addr).await.unwrap();
    axum::serve(listener, app).await.unwrap();
}
