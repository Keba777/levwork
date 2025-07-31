use sqlx::{PgPool, Error};
use uuid::Uuid;
use chrono::Utc;
use crate::models::application::{Application, ApplicationStatus};

/// Create new application
pub async fn create_application(
    pool: &PgPool,
    app: Application,
) -> Result<Application, Error> {
    let now = Utc::now().naive_utc();
    sqlx::query_as!(
        Application,
        r#"
        INSERT INTO applications (job_id, freelancer_id, cover_letter, status, applied_at, updated_at)
        VALUES ($1, $2, $3, $4, $5, $5)
        RETURNING *
        "#,
        app.job_id,
        app.freelancer_id,
        app.cover_letter,
        app.status as ApplicationStatus,
        now
    )
    .fetch_one(pool)
    .await
}

/// Get single application by job and freelancer
pub async fn get_application(
    pool: &PgPool,
    job_id: Uuid,
    freelancer_id: Uuid,
) -> Result<Application, Error> {
    sqlx::query_as!(
        Application,
        "SELECT * FROM applications WHERE job_id = $1 AND freelancer_id = $2",
        job_id,
        freelancer_id
    )
    .fetch_one(pool)
    .await
}

/// Get all applications (Admin or Debug)
pub async fn get_all_applications(pool: &PgPool) -> Result<Vec<Application>, Error> {
    sqlx::query_as!(
        Application,
        "SELECT * FROM applications ORDER BY applied_at DESC"
    )
    .fetch_all(pool)
    .await
}

/// Get applications by freelancer
pub async fn get_applications_by_freelancer_id(
    pool: &PgPool,
    freelancer_id: Uuid,
) -> Result<Vec<Application>, Error> {
    sqlx::query_as!(
        Application,
        "SELECT * FROM applications WHERE freelancer_id = $1 ORDER BY applied_at DESC",
        freelancer_id
    )
    .fetch_all(pool)
    .await
}

/// Get applications for a specific job (for clients)
pub async fn get_applications_by_job_id(
    pool: &PgPool,
    job_id: Uuid,
) -> Result<Vec<Application>, Error> {
    sqlx::query_as!(
        Application,
        "SELECT * FROM applications WHERE job_id = $1 ORDER BY applied_at DESC",
        job_id
    )
    .fetch_all(pool)
    .await
}

/// Update application status (Pending → Accepted / Rejected)
pub async fn update_application_status(
    pool: &PgPool,
    job_id: Uuid,
    freelancer_id: Uuid,
    new_status: ApplicationStatus,
) -> Result<Application, Error> {
    let now = Utc::now().naive_utc();
    sqlx::query_as!(
        Application,
        "UPDATE applications SET status = $1, updated_at = $2 WHERE job_id = $3 AND freelancer_id = $4 RETURNING *",
        new_status as ApplicationStatus,
        now,
        job_id,
        freelancer_id
    )
    .fetch_one(pool)
    .await
}

/// Delete application (used for withdrawal or admin cleanup)
pub async fn delete_application(
    pool: &PgPool,
    job_id: Uuid,
    freelancer_id: Uuid,
) -> Result<(), Error> {
    sqlx::query!(
        "DELETE FROM applications WHERE job_id = $1 AND freelancer_id = $2",
        job_id,
        freelancer_id
    )
    .execute(pool)
    .await?;
    Ok(())
}
