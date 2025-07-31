use serde::{Serialize, Deserialize};
use uuid::Uuid;
use chrono::{NaiveDateTime};
use sqlx::FromRow;

#[derive(Debug, Serialize, Deserialize, FromRow)]
pub struct Profile {
    pub user_id: Uuid,
    pub name: String,
    pub profile_picture: String,
    pub bio: String,
    pub skills: Vec<String>,
    pub rating: f32,
    pub created_at: NaiveDateTime,
    pub updated_at: NaiveDateTime,
}
