use crate::{config::AppState, db::job::*, models::job::Job};
use axum::{
    extract::{Path, State},
    http::StatusCode,
    routing::{delete, get, post, put},
    Json, Router,
};
use chrono::{NaiveDateTime, Utc};
use uuid::Uuid;

#[derive(serde::Deserialize)]
pub struct CreateJobInput {
    pub client_id: Uuid,
    pub title: String,
    pub description: String,
    pub budget: f64,
    pub category: String,
    pub deadline: NaiveDateTime,
}

#[derive(serde::Deserialize)]
pub struct UpdateJobInput {
    pub title: String,
    pub description: String,
    pub budget: f64,
    pub category: String,
    pub deadline: NaiveDateTime,
    pub is_filled: bool,
    pub applicants: Vec<Uuid>,
}

#[derive(serde::Deserialize)]
pub struct FilledStatusUpdate {
    pub is_filled: bool,
}

pub fn job_routes() -> Router<AppState> {
    Router::new()
        .route("/jobs", post(create_job_handler).get(get_all_jobs_handler))
        .route(
            "/jobs/:id",
            get(get_job_by_id_handler)
                .put(update_job_handler)
                .delete(delete_job_handler),
        )
        .route("/jobs/client/:client_id", get(get_jobs_by_client_handler))
        .route("/jobs/:id/status", put(update_job_filled_handler))
        .route("/jobs/:id/apply/:freelancer_id", put(apply_to_job_handler))
}

// POST /jobs
async fn create_job_handler(
    State(state): State<AppState>,
    Json(input): Json<CreateJobInput>,
) -> Result<Json<Job>, StatusCode> {
    let now = Utc::now().naive_utc();
    let job = Job {
        id: Uuid::new_v4(),
        client_id: input.client_id,
        title: input.title,
        description: input.description,
        budget: input.budget,
        category: input.category,
        deadline: input.deadline,
        is_filled: false,
        applicants: vec![],
        created_at: now,
        updated_at: now,
    };

    create_job(&state.db, job)
        .await
        .map(Json)
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)
}

// GET /jobs
async fn get_all_jobs_handler(State(state): State<AppState>) -> Result<Json<Vec<Job>>, StatusCode> {
    get_all_jobs(&state.db)
        .await
        .map(Json)
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)
}

// GET /jobs/:id
async fn get_job_by_id_handler(
    State(state): State<AppState>,
    Path(id): Path<Uuid>,
) -> Result<Json<Job>, StatusCode> {
    get_job_by_id(&state.db, id)
        .await
        .map(Json)
        .map_err(|_| StatusCode::NOT_FOUND)
}

// GET /jobs/client/:client_id
async fn get_jobs_by_client_handler(
    State(state): State<AppState>,
    Path(client_id): Path<Uuid>,
) -> Result<Json<Vec<Job>>, StatusCode> {
    get_jobs_by_client_id(&state.db, client_id)
        .await
        .map(Json)
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)
}

// PUT /jobs/:id
async fn update_job_handler(
    State(state): State<AppState>,
    Path(id): Path<Uuid>,
    Json(input): Json<UpdateJobInput>,
) -> Result<Json<Job>, StatusCode> {
    let existing = get_job_by_id(&state.db, id)
        .await
        .map_err(|_| StatusCode::NOT_FOUND)?;

    let updated = Job {
        id: existing.id,
        client_id: existing.client_id,
        title: input.title,
        description: input.description,
        budget: input.budget,
        category: input.category,
        deadline: input.deadline,
        is_filled: input.is_filled,
        applicants: input.applicants,
        created_at: existing.created_at,
        updated_at: Utc::now().naive_utc(),
    };

    update_job(&state.db, updated)
        .await
        .map(Json)
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)
}

// PUT /jobs/:id/status
async fn update_job_filled_handler(
    State(state): State<AppState>,
    Path(id): Path<Uuid>,
    Json(payload): Json<FilledStatusUpdate>,
) -> Result<Json<Job>, StatusCode> {
    update_job_filled_status(&state.db, id, payload.is_filled)
        .await
        .map(Json)
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)
}

// PUT /jobs/:id/apply/:freelancer_id
async fn apply_to_job_handler(
    State(state): State<AppState>,
    Path((job_id, freelancer_id)): Path<(Uuid, Uuid)>,
) -> Result<Json<Job>, StatusCode> {
    apply_to_job(&state.db, job_id, freelancer_id)
        .await
        .map(Json)
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)
}

// DELETE /jobs/:id
async fn delete_job_handler(
    State(state): State<AppState>,
    Path(id): Path<Uuid>,
) -> Result<StatusCode, StatusCode> {
    delete_job(&state.db, id)
        .await
        .map(|_| StatusCode::NO_CONTENT)
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)
}
