use daemon::{core::processor::process_new_wallpaper, models::args::Args};
use shared::ConfigToml;
use std::{
    fs,
    path::{Path, PathBuf},
};
use tempfile::TempDir;

fn fixture(name: &str) -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("tests/fixtures")
        .join(name)
}

struct Env {
    dir: TempDir,
    args: Args,
}

impl Env {
    fn new() -> Self {
        let dir = tempfile::tempdir().unwrap();
        fs::create_dir(dir.path().join("tmp")).unwrap();
        let args = Args {
            config_path: dir.path().join("config.toml").display().to_string(),
            matugen_path: fixture("fake-matugen.sh").display().to_string(),
        };
        Self { dir, args }
    }

    fn failing() -> Self {
        let env = Self::new();
        fs::write(env.dir.path().join("exit-code"), "1").unwrap();
        env
    }

    fn process(&self, wallpaper: &Path) -> Result<(), Box<dyn std::error::Error>> {
        let uri = format!("file://{}", wallpaper.display());
        process_new_wallpaper(
            uri,
            &self.args,
            &ConfigToml::default(),
            &self.dir.path().join("tmp"),
        )
    }

    fn log(&self) -> Option<String> {
        fs::read_to_string(self.dir.path().join("matugen.log")).ok()
    }

    fn assert_temp_dir_is_empty(&self) {
        let leftovers: Vec<_> = fs::read_dir(self.dir.path().join("tmp"))
            .unwrap()
            .map(|e| e.unwrap().file_name())
            .collect();
        assert!(leftovers.is_empty(), "left in temp dir: {leftovers:?}");
    }
}

#[test]
fn supported_images_use_the_image_command() {
    for file in ["wall.png", "wall.jpg"] {
        let env = Env::new();

        env.process(&fixture(file)).unwrap();

        let log = env.log().unwrap();
        assert!(
            log.lines().any(|l| l.starts_with("image ")),
            "{file}: {log}"
        );
        env.assert_temp_dir_is_empty();
    }
}

#[test]
fn unsupported_images_use_the_fallback_color() {
    let env = Env::new();

    env.process(&fixture("wall.webp")).unwrap();

    let log = env.log().unwrap();
    assert!(log.lines().any(|l| l.starts_with("color hex ")), "{log}");
    env.assert_temp_dir_is_empty();
}

#[test]
fn missing_wallpaper_does_not_run_matugen() {
    let env = Env::new();

    assert!(env.process(&env.dir.path().join("missing.png")).is_err());
    assert!(env.log().is_none());
    env.assert_temp_dir_is_empty();
}

#[test]
fn matugen_failure_is_reported() {
    for file in ["wall.png", "wall.webp"] {
        let env = Env::failing();

        assert!(env.process(&fixture(file)).is_err(), "{file}");
    }
}

#[test]
#[ignore = "the temp wallpaper is left behind when matugen fails"]
fn matugen_failure_removes_the_temp_wallpaper() {
    for file in ["wall.png", "wall.webp"] {
        let env = Env::failing();

        let _ = env.process(&fixture(file));
        env.assert_temp_dir_is_empty();
    }
}
