use crate::config::AppState;
use crate::db::profile as db_profile;
use crate::models::profile::Profile;
use axum::{
    extract::{Path, State},
    http::StatusCode,
    routing::{delete, get, post, put},
    Json, Router,
};
use uuid::Uuid;

// Create new profile (POST /api/profiles)
async fn create_profile(
    State(state): State<AppState>,
    Json(payload): Json<Profile>,
) -> Result<StatusCode, (StatusCode, String)> {
    match db_profile::create_profile(&state.db, &payload).await {
        Ok(_) => Ok(StatusCode::CREATED),
        Err(e) => Err((
            StatusCode::INTERNAL_SERVER_ERROR,
            format!("Failed to create profile: {}", e),
        )),
    }
}

// Get all profiles (GET /api/profiles)
async fn get_all_profiles(
    State(state): State<AppState>,
) -> Result<Json<Vec<Profile>>, (StatusCode, String)> {
    match db_profile::get_all_profiles(&state.db).await {
        Ok(profiles) => Ok(Json(profiles)),
        Err(e) => Err((
            StatusCode::INTERNAL_SERVER_ERROR,
            format!("Failed to fetch profiles: {}", e),
        )),
    }
}

// Get profile by user_id (GET /api/profiles/:user_id)
async fn get_profile(
    State(state): State<AppState>,
    Path(user_id): Path<Uuid>,
) -> Result<Json<Profile>, (StatusCode, String)> {
    match db_profile::get_profile(&state.db, user_id).await {
        Ok(profile) => Ok(Json(profile)),
        Err(e) => Err((StatusCode::NOT_FOUND, format!("Profile not found: {}", e))),
    }
}

// Update profile (PUT /api/profiles/:user_id)
async fn update_profile(
    State(state): State<AppState>,
    Path(user_id): Path<Uuid>,
    Json(payload): Json<Profile>,
) -> Result<StatusCode, (StatusCode, String)> {
    if payload.user_id != user_id {
        return Err((StatusCode::BAD_REQUEST, "User ID mismatch".to_string()));
    }
    match db_profile::update_profile(&state.db, &payload).await {
        Ok(_) => Ok(StatusCode::NO_CONTENT),
        Err(e) => Err((
            StatusCode::INTERNAL_SERVER_ERROR,
            format!("Failed to update profile: {}", e),
        )),
    }
}

// Delete profile (DELETE /api/profiles/:user_id)
async fn delete_profile(
    State(state): State<AppState>,
    Path(user_id): Path<Uuid>,
) -> Result<StatusCode, (StatusCode, String)> {
    match db_profile::delete_profile(&state.db, user_id).await {
        Ok(_) => Ok(StatusCode::NO_CONTENT),
        Err(e) => Err((
            StatusCode::INTERNAL_SERVER_ERROR,
            format!("Failed to delete profile: {}", e),
        )),
    }
}

// Get profiles by skill (GET /api/profiles/skill/:skill)
async fn get_profiles_by_skill(
    State(state): State<AppState>,
    Path(skill): Path<String>,
) -> Result<Json<Vec<Profile>>, (StatusCode, String)> {
    match db_profile::get_profiles_by_skill(&state.db, skill).await {
        Ok(profiles) => Ok(Json(profiles)),
        Err(e) => Err((
            StatusCode::INTERNAL_SERVER_ERROR,
            format!("Failed to get profiles by skill: {}", e),
        )),
    }
}

// Define profile routes
pub fn profile_routes() -> Router<AppState> {
    Router::new()
        .route("/profiles", post(create_profile).get(get_all_profiles))
        .route(
            "/profiles/:user_id",
            get(get_profile).put(update_profile).delete(delete_profile),
        )
        .route("/profiles/skill/:skill", get(get_profiles_by_skill))
}
