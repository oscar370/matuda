use daemon::{models::args::Args, services::matugen};
use shared::{ConfigToml, TemplateConfig};
use std::{
    collections::HashMap,
    fs,
    path::{Path, PathBuf},
};
use tempfile::TempDir;

type Case = (String, Box<dyn Fn(&mut ConfigToml)>);

const TEMPLATE: &str = "\
{{colors.primary.default.hex}}
{{colors.on_primary.default.hex}}
{{colors.surface.default.hex}}
{{colors.secondary.default.hex}}
";

fn matugen_bin() -> Option<String> {
    std::env::var("MATUGEN_BIN").ok()
}

fn wallpaper() -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR")).join("tests/fixtures/wall.png")
}

struct Env {
    dir: TempDir,
    args: Args,
}

impl Env {
    fn new(bin: &str) -> Self {
        let dir = tempfile::tempdir().unwrap();
        fs::write(dir.path().join("in.txt"), TEMPLATE).unwrap();
        let args = Args {
            config_path: dir.path().join("config.toml").display().to_string(),
            matugen_path: bin.to_string(),
        };
        Self { dir, args }
    }

    fn path(&self, name: &str) -> String {
        self.dir.path().join(name).display().to_string()
    }

    fn config(&self, edit: impl FnOnce(&mut ConfigToml)) -> ConfigToml {
        let mut config = ConfigToml {
            app: Default::default(),
            templates: HashMap::from([(
                "contract".to_string(),
                TemplateConfig {
                    input_path: self.path("in.txt"),
                    output_path: Some(self.path("out.txt")),
                    pre_hook: String::new(),
                    post_hook: String::new(),
                },
            )]),
        };
        edit(&mut config);
        fs::write(
            &self.args.config_path,
            shared::to_matugen_toml(&config).unwrap(),
        )
        .unwrap();
        let _ = fs::remove_file(self.path("out.txt"));
        config
    }

    fn assert_rendered(&self) {
        let out = fs::read_to_string(self.path("out.txt")).expect("template was not rendered");
        let lines: Vec<_> = out.lines().collect();
        assert_eq!(lines.len(), TEMPLATE.lines().count(), "{out}");
        for line in lines {
            assert!(is_hex_color(line), "not a hex color: {line:?}");
        }
    }
}

fn is_hex_color(s: &str) -> bool {
    s.len() == 7
        && s.starts_with('#')
        && s[1..]
            .chars()
            .all(|c| c.is_ascii_digit() || ('a'..='f').contains(&c))
}

#[test]
fn renders_template_from_image() {
    let Some(bin) = matugen_bin() else { return };
    let env = Env::new(&bin);
    let config = env.config(|_| {});

    matugen::generate_colors(&wallpaper(), &env.args, &config).unwrap();

    env.assert_rendered();
}

#[test]
fn renders_template_from_fallback_color() {
    let Some(bin) = matugen_bin() else { return };
    let env = Env::new(&bin);
    let config = env.config(|_| {});

    matugen::generate_with_fallback(&env.args, &config).unwrap();

    env.assert_rendered();
}

#[test]
fn accepts_every_option_offered_by_the_app() {
    let Some(bin) = matugen_bin() else { return };
    let env = Env::new(&bin);

    let mut cases: Vec<Case> = Vec::new();
    for &v in shared::COLOR_SCHEMAS {
        cases.push((
            format!("color_schema={v}"),
            Box::new(move |c| c.app.color_schema = v.into()),
        ));
    }
    for &v in shared::MODES {
        cases.push((
            format!("mode={v}"),
            Box::new(move |c| c.app.mode = v.into()),
        ));
    }
    for &v in shared::RESIZE_FILTERS {
        cases.push((
            format!("resize_filter={v}"),
            Box::new(move |c| c.app.resize_filter = v.into()),
        ));
    }
    for &v in shared::PREFER_VALUES {
        cases.push((
            format!("prefer={v}"),
            Box::new(move |c| c.app.prefer = v.into()),
        ));
    }
    for v in [-1.0, -0.5, 0.0, 1.0] {
        cases.push((
            format!("contrast={v}"),
            Box::new(move |c| c.app.contrast = v),
        ));
    }

    let failures: Vec<String> = cases
        .into_iter()
        .filter_map(|(name, edit)| {
            let config = env.config(edit);
            match matugen::generate_colors(&wallpaper(), &env.args, &config) {
                Ok(()) if fs::metadata(env.path("out.txt")).is_ok() => None,
                Ok(()) => Some(format!("{name}: template was not rendered")),
                Err(e) => Some(format!("{name}: {e}")),
            }
        })
        .collect();

    assert!(
        failures.is_empty(),
        "failed options:\n{}",
        failures.join("\n")
    );
}

#[test]
fn runs_template_hooks() {
    let Some(bin) = matugen_bin() else { return };
    let env = Env::new(&bin);
    let (pre, post) = (env.path("pre"), env.path("post"));
    let config = env.config(|c| {
        let template = c.templates.get_mut("contract").unwrap();
        template.pre_hook = format!("touch {pre}");
        template.post_hook = format!("touch {post}");
    });

    matugen::generate_colors(&wallpaper(), &env.args, &config).unwrap();

    assert!(Path::new(&pre).exists(), "pre_hook did not run");
    assert!(Path::new(&post).exists(), "post_hook did not run");
}
