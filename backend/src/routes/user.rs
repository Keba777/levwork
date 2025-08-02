use crate::{
    config::AppState,
    db::user::{
        create_user, delete_user, get_all_users, get_user_by_id, get_user_by_wallet_address,
        update_user_role,
    },
    models::user::{User, UserRole},
};
use axum::{
    extract::{Path, State},
    http::StatusCode,
    routing::{delete, get, post, put},
    Json, Router,
};
use uuid::Uuid;

#[derive(serde::Deserialize)]
struct CreateUserInput {
    wallet_address: String,
    role: UserRole,
}

#[derive(serde::Deserialize)]
struct UpdateUserRoleInput {
    role: UserRole,
}

pub fn user_routes() -> Router<AppState> {
    Router::new()
        .route(
            "/users",
            post(create_user_handler).get(get_all_users_handler),
        )
        .route("/users/id/:id", get(get_user_by_id_handler))
        .route("/users/wallet/:wallet", get(get_user_by_wallet_handler))
        .route("/users/:id/role", put(update_user_role_handler))
        .route("/users/:id", delete(delete_user_handler))
}

// POST /users
async fn create_user_handler(
    State(state): State<AppState>,
    Json(payload): Json<CreateUserInput>,
) -> Result<Json<User>, StatusCode> {
    let user = create_user(&state.db, payload.wallet_address, payload.role)
        .await
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
    Ok(Json(user))
}

// GET /users
async fn get_all_users_handler(
    State(state): State<AppState>,
) -> Result<Json<Vec<User>>, StatusCode> {
    let users = get_all_users(&state.db)
        .await
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
    Ok(Json(users))
}

// GET /users/id/:id
async fn get_user_by_id_handler(
    State(state): State<AppState>,
    Path(id): Path<Uuid>,
) -> Result<Json<User>, StatusCode> {
    let user = get_user_by_id(&state.db, id)
        .await
        .map_err(|_| StatusCode::NOT_FOUND)?;
    Ok(Json(user))
}

// GET /users/wallet/:wallet
async fn get_user_by_wallet_handler(
    State(state): State<AppState>,
    Path(wallet): Path<String>,
) -> Result<Json<User>, StatusCode> {
    let user = get_user_by_wallet_address(&state.db, &wallet)
        .await
        .map_err(|_| StatusCode::NOT_FOUND)?;
    Ok(Json(user))
}

// PUT /users/:id/role
async fn update_user_role_handler(
    State(state): State<AppState>,
    Path(id): Path<Uuid>,
    Json(payload): Json<UpdateUserRoleInput>,
) -> Result<Json<User>, StatusCode> {
    let user = update_user_role(&state.db, id, payload.role)
        .await
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
    Ok(Json(user))
}

// DELETE /users/:id
async fn delete_user_handler(
    State(state): State<AppState>,
    Path(id): Path<Uuid>,
) -> Result<StatusCode, StatusCode> {
    delete_user(&state.db, id)
        .await
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
    Ok(StatusCode::NO_CONTENT)
}
