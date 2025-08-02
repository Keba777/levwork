use crate::config::AppState;
use crate::contracts::job_contract;
use axum::{extract::State, routing::get, Json, Router};

/// GET /contract/jobs/count
/// Returns the number of jobs from the smart contract
pub async fn job_count_handler(State(_): State<AppState>) -> Json<u64> {
    match job_contract::get_job_count("localhost").await {
        Ok(count) => Json(count),
        Err(_) => {
            eprintln!("⚠️ Failed to fetch job count from smart contract");
            Json(0)
        }
    }
}

/// Define contract-related routes (blockchain)
pub fn contract_routes() -> Router<AppState> {
    Router::new().route("/contract/jobs/count", get(job_count_handler))
}
