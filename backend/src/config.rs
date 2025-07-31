use std::env;
use dotenvy::dotenv;
use sqlx::{PgPool, postgres::PgPoolOptions};

#[derive(Clone)] // Add Clone derive
pub struct AppState {
    pub db: PgPool,
}

pub async fn init_config() -> AppState {
    dotenv().ok();

    let database_url = env::var("DATABASE_URL")
        .expect("DATABASE_URL must be set in .env");

    let pool = PgPoolOptions::new()
        .max_connections(5)
        .connect(&database_url)
        .await
        .expect("Failed to connect to the database");

    AppState { db: pool }
}