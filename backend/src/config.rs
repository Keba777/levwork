use dotenvy::dotenv;
use sqlx::{postgres::PgPoolOptions, PgPool};
use std::env;

#[derive(Clone)] // Add Clone derive
pub struct AppState {
    pub db: PgPool,
}

pub async fn init_config() -> AppState {
    dotenv().ok();

    let database_url = env::var("DATABASE_URL").expect("DATABASE_URL must be set in .env");
    println!("DATABASE_URL: {}", database_url);

    let pool = PgPoolOptions::new()
        .max_connections(5)
        .connect(&database_url)
        .await
        .expect("Failed to connect to the database");

    println!("Database connected successfully!");
    AppState { db: pool }
}
