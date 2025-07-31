use axum::{routing::get, Router};
use std::net::SocketAddr;

mod config;
use config::init_config;

#[tokio::main]
async fn main() {
    // Load config and DB pool
    let state = init_config().await;

    // Define router
    let app = Router::new()
        .route("/", get(|| async { "LevWork Backend is Running!" }))
        .with_state(state);

    // Bind to port 8000
    let addr = SocketAddr::from(([0, 0, 0, 0], 8000));
    println!("🚀 Server listening on {}", addr);

    // Create a TCP listener
    let listener = tokio::net::TcpListener::bind(addr).await.unwrap();

    // Run the app with axum::serve
    axum::serve(listener, app).await.unwrap();
}
