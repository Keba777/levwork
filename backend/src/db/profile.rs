use crate::models::profile::Profile;
use sqlx::{PgPool, Error};
use uuid::Uuid;

pub async fn create_profile(pool: &PgPool, profile: &Profile) -> Result<(), Error> {
    sqlx::query!(
        r#"
        INSERT INTO profiles (user_id, name, profile_picture, bio, skills, rating, created_at, updated_at)
        VALUES ($1, $2, $3, $4, $5, $6, now(), now())
        "#,
        profile.user_id,
        profile.name,
        profile.profile_picture,
        profile.bio,
        &profile.skills,
        profile.rating,
    )
    .execute(pool)
    .await?;
    Ok(())
}

pub async fn get_all_profiles(pool: &PgPool) -> Result<Vec<Profile>, Error> {
    sqlx::query_as!(
        Profile,
        r#"
        SELECT user_id, name, profile_picture, bio, skills, rating, created_at, updated_at
        FROM profiles
        ORDER BY rating DESC
        "#
    )
    .fetch_all(pool)
    .await
}

pub async fn get_profile(pool: &PgPool, user_id: Uuid) -> Result<Profile, Error> {
    sqlx::query_as!(
        Profile,
        r#"
        SELECT user_id, name, profile_picture, bio, skills, rating, created_at, updated_at
        FROM profiles
        WHERE user_id = $1
        "#,
        user_id
    )
    .fetch_one(pool)
    .await
}

pub async fn update_profile(pool: &PgPool, profile: &Profile) -> Result<(), Error> {
    sqlx::query!(
        r#"
        UPDATE profiles
        SET name = $1,
            profile_picture = $2,
            bio = $3,
            skills = $4,
            rating = $5,
            updated_at = now()
        WHERE user_id = $6
        "#,
        profile.name,
        profile.profile_picture,
        profile.bio,
        &profile.skills,
        profile.rating,
        profile.user_id
    )
    .execute(pool)
    .await?;
    Ok(())
}

pub async fn delete_profile(pool: &PgPool, user_id: Uuid) -> Result<(), Error> {
    sqlx::query!(
        r#"
        DELETE FROM profiles
        WHERE user_id = $1
        "#,
        user_id
    )
    .execute(pool)
    .await?;
    Ok(())
}

pub async fn get_profiles_by_skill(pool: &PgPool, skill: String) -> Result<Vec<Profile>, Error> {
    sqlx::query_as!(
        Profile,
        r#"
        SELECT user_id, name, profile_picture, bio, skills, rating, created_at, updated_at
        FROM profiles
        WHERE $1 = ANY(skills)
        "#,
        skill
    )
    .fetch_all(pool)
    .await
}
