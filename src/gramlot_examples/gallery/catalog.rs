//! The host supplies the catalog of native, routable lessons at build time.
use serde::Deserialize;
use std::sync::LazyLock;

#[derive(Deserialize)]
pub struct Lesson {
    pub key: String,
    pub title: String,
    pub folder: String,
}
#[derive(Deserialize)]
pub struct Family {
    pub title: String,
    pub folder: String,
    pub examples: Vec<Lesson>,
}
#[derive(Deserialize)]
pub struct Catalog {
    pub families: Vec<Family>,
}
pub static CATALOG: LazyLock<Catalog> = LazyLock::new(|| {
    serde_json::from_str(include_str!(env!("GRAMLOT_GALLERY_CATALOG")))
        .expect("validated gallery catalog")
});
pub fn url(family: &Family, lesson: &Lesson) -> String {
    format!("/gallery/{}/{}", family.folder, lesson.folder)
}
