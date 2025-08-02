use crate::models::job::Job;
use chrono::Utc;
use sqlx::{Error, PgPool};
use uuid::Uuid;

pub async fn create_job(pool: &PgPool, job: Job) -> Result<Job, Error> {
    let now = Utc::now().naive_utc();

    sqlx::query_as!(
        Job,
        r#"
        INSERT INTO jobs (id, client_id, title, description, budget, category, deadline, is_filled, applicants, created_at, updated_at)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $10)
        RETURNING *
        "#,
        job.id,
        job.client_id,
        job.title,
        job.description,
        job.budget,
        job.category,
        job.deadline,
        job.is_filled,
        &job.applicants,
        now
    )
    .fetch_one(pool)
    .await
}

pub async fn get_job_by_id(pool: &PgPool, id: Uuid) -> Result<Job, Error> {
    sqlx::query_as!(Job, "SELECT * FROM jobs WHERE id = $1", id)
        .fetch_one(pool)
        .await
}

pub async fn get_all_jobs(pool: &PgPool) -> Result<Vec<Job>, Error> {
    sqlx::query_as!(Job, "SELECT * FROM jobs ORDER BY created_at DESC")
        .fetch_all(pool)
        .await
}

pub async fn get_jobs_by_client_id(pool: &PgPool, client_id: Uuid) -> Result<Vec<Job>, Error> {
    sqlx::query_as!(
        Job,
        "SELECT * FROM jobs WHERE client_id = $1 ORDER BY created_at DESC",
        client_id
    )
    .fetch_all(pool)
    .await
}

pub async fn update_job(pool: &PgPool, job: Job) -> Result<Job, Error> {
    let now = Utc::now().naive_utc();

    sqlx::query_as!(
        Job,
        r#"
        UPDATE jobs
        SET title = $1,
            description = $2,
            budget = $3,
            category = $4,
            deadline = $5,
            is_filled = $6,
            applicants = $7,
            updated_at = $8
        WHERE id = $9
        RETURNING *
        "#,
        job.title,
        job.description,
        job.budget,
        job.category,
        job.deadline,
        job.is_filled,
        &job.applicants,
        now,
        job.id
    )
    .fetch_one(pool)
    .await
}

pub async fn update_job_filled_status(
    pool: &PgPool,
    id: Uuid,
    is_filled: bool,
) -> Result<Job, Error> {
    let now = Utc::now().naive_utc();
    sqlx::query_as!(
        Job,
        "UPDATE jobs SET is_filled = $1, updated_at = $2 WHERE id = $3 RETURNING *",
        is_filled,
        now,
        id
    )
    .fetch_one(pool)
    .await
}

pub async fn delete_job(pool: &PgPool, id: Uuid) -> Result<(), Error> {
    sqlx::query!("DELETE FROM jobs WHERE id = $1", id)
        .execute(pool)
        .await?;
    Ok(())
}

/// Append a freelancer_id to the applicants array (if not already present)
pub async fn apply_to_job(pool: &PgPool, job_id: Uuid, freelancer_id: Uuid) -> Result<Job, Error> {
    let now = Utc::now().naive_utc();

    sqlx::query_as!(
        Job,
        r#"
        UPDATE jobs
        SET applicants = array_append(applicants, $1), updated_at = $2
        WHERE id = $3 AND NOT (applicants @> ARRAY[$1]::uuid[])
        RETURNING *
        "#,
        freelancer_id,
        now,
        job_id
    )
    .fetch_one(pool)
    .await
}
