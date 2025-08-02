use crate::config::AppState;
use crate::db::application as db_app;
use crate::models::application::{Application, ApplicationStatus};
use axum::{
    extract::{Path, State},
    http::StatusCode,
    response::IntoResponse,
    routing::{delete, get, post, put},
    Json, Router,
};
use uuid::Uuid;

// Create a new application (POST /api/applications)
async fn create_application(
    State(state): State<AppState>,
    Json(payload): Json<Application>,
) -> Result<Json<Application>, (StatusCode, String)> {
    match db_app::create_application(&state.db, payload).await {
        Ok(app) => Ok(Json(app)),
        Err(e) => Err((
            StatusCode::INTERNAL_SERVER_ERROR,
            format!("Failed to create application: {}", e),
        )),
    }
}

// Get application by job_id and freelancer_id (GET /api/applications/:job_id/:freelancer_id)
async fn get_application(
    State(state): State<AppState>,
    Path((job_id, freelancer_id)): Path<(Uuid, Uuid)>,
) -> Result<Json<Application>, (StatusCode, String)> {
    match db_app::get_application(&state.db, job_id, freelancer_id).await {
        Ok(app) => Ok(Json(app)),
        Err(e) => Err((
            StatusCode::NOT_FOUND,
            format!("Application not found: {}", e),
        )),
    }
}

// Get all applications (GET /api/applications)
async fn get_all_applications(
    State(state): State<AppState>,
) -> Result<Json<Vec<Application>>, (StatusCode, String)> {
    match db_app::get_all_applications(&state.db).await {
        Ok(apps) => Ok(Json(apps)),
        Err(e) => Err((
            StatusCode::INTERNAL_SERVER_ERROR,
            format!("Failed to get applications: {}", e),
        )),
    }
}

// Get applications by freelancer_id (GET /api/applications/freelancer/:freelancer_id)
async fn get_applications_by_freelancer(
    State(state): State<AppState>,
    Path(freelancer_id): Path<Uuid>,
) -> Result<Json<Vec<Application>>, (StatusCode, String)> {
    match db_app::get_applications_by_freelancer_id(&state.db, freelancer_id).await {
        Ok(apps) => Ok(Json(apps)),
        Err(e) => Err((
            StatusCode::INTERNAL_SERVER_ERROR,
            format!("Failed to get applications: {}", e),
        )),
    }
}

// Get applications by job_id (GET /api/applications/job/:job_id)
async fn get_applications_by_job(
    State(state): State<AppState>,
    Path(job_id): Path<Uuid>,
) -> Result<Json<Vec<Application>>, (StatusCode, String)> {
    match db_app::get_applications_by_job_id(&state.db, job_id).await {
        Ok(apps) => Ok(Json(apps)),
        Err(e) => Err((
            StatusCode::INTERNAL_SERVER_ERROR,
            format!("Failed to get applications: {}", e),
        )),
    }
}

// Update application status (PUT /api/applications/:job_id/:freelancer_id/status)
async fn update_application_status(
    State(state): State<AppState>,
    Path((job_id, freelancer_id)): Path<(Uuid, Uuid)>,
    Json(new_status): Json<ApplicationStatus>,
) -> Result<Json<Application>, (StatusCode, String)> {
    match db_app::update_application_status(&state.db, job_id, freelancer_id, new_status).await {
        Ok(app) => Ok(Json(app)),
        Err(e) => Err((
            StatusCode::INTERNAL_SERVER_ERROR,
            format!("Failed to update application status: {}", e),
        )),
    }
}

// Delete application (DELETE /api/applications/:job_id/:freelancer_id)
async fn delete_application(
    State(state): State<AppState>,
    Path((job_id, freelancer_id)): Path<(Uuid, Uuid)>,
) -> Result<StatusCode, (StatusCode, String)> {
    match db_app::delete_application(&state.db, job_id, freelancer_id).await {
        Ok(_) => Ok(StatusCode::NO_CONTENT),
        Err(e) => Err((
            StatusCode::INTERNAL_SERVER_ERROR,
            format!("Failed to delete application: {}", e),
        )),
    }
}

// Define the router
pub fn application_routes() -> Router<AppState> {
    Router::new()
        .route(
            "/applications",
            post(create_application).get(get_all_applications),
        )
        .route(
            "/applications/:job_id/:freelancer_id",
            get(get_application).delete(delete_application),
        )
        .route(
            "/applications/:job_id/:freelancer_id/status",
            put(update_application_status),
        )
        .route(
            "/applications/freelancer/:freelancer_id",
            get(get_applications_by_freelancer),
        )
        .route("/applications/job/:job_id", get(get_applications_by_job))
}
