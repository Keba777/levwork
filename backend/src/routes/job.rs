use axum::{extract::State, Json};
use crate::contracts::job_contract;
use crate::utils::AppState;

pub async fn job_count_handler(State(_): State<AppState>) -> Json<u64> {
    match job_contract::get_job_count("localhost").await {
        Ok(count) => Json(count),
        Err(_) => {
            eprintln!("Failed to fetch job count");
            Json(0)
        }
    }
}
