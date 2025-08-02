use crate::models::user::{User, UserRole};
use chrono::Utc;
use sqlx::PgPool;
use uuid::Uuid;

/// Create new user
pub async fn create_user(
    pool: &PgPool,
    wallet_address: String,
    role: UserRole,
) -> Result<User, sqlx::Error> {
    let now = Utc::now().naive_utc();
    sqlx::query_as!(
        User,
        r#"
        INSERT INTO users (id, wallet_address, role, created_at, updated_at)
        VALUES ($1, $2, $3, $4, $4)
        RETURNING *
        "#,
        Uuid::new_v4(),
        wallet_address,
        role as UserRole,
        now
    )
    .fetch_one(pool)
    .await
}

// Get user by UUID
pub async fn get_user_by_id(pool: &PgPool, id: Uuid) -> Result<User, sqlx::Error> {
    sqlx::query_as!(User, "SELECT * FROM users WHERE id = $1", id)
        .fetch_one(pool)
        .await
}

// Get user by wallet address
pub async fn get_user_by_wallet_address(
    pool: &PgPool,
    wallet_address: &str,
) -> Result<User, sqlx::Error> {
    sqlx::query_as!(
        User,
        "SELECT * FROM users WHERE wallet_address = $1",
        wallet_address
    )
    .fetch_one(pool)
    .await
}

// Get all users (Admin view)
pub async fn get_all_users(pool: &PgPool) -> Result<Vec<User>, sqlx::Error> {
    sqlx::query_as!(User, "SELECT * FROM users ORDER BY created_at DESC")
        .fetch_all(pool)
        .await
}

// Update user role
pub async fn update_user_role(
    pool: &PgPool,
    id: Uuid,
    new_role: UserRole,
) -> Result<User, sqlx::Error> {
    let now = Utc::now().naive_utc();
    sqlx::query_as!(
        User,
        "UPDATE users SET role = $1, updated_at = $2 WHERE id = $3 RETURNING *",
        new_role as UserRole,
        now,
        id
    )
    .fetch_one(pool)
    .await
}

// Delete user
pub async fn delete_user(pool: &PgPool, id: Uuid) -> Result<(), sqlx::Error> {
    sqlx::query!("DELETE FROM users WHERE id = $1", id)
        .execute(pool)
        .await?;
    Ok(())
}
