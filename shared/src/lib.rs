use serde::{Deserialize, Serialize};
use specta::Type;
use std::collections::HashMap;

#[derive(Serialize, Deserialize, Debug, Clone, Type)]
pub struct ConfigToml {
    pub app: AppConfig,
    pub templates: HashMap<String, TemplateConfig>,
}

#[derive(Serialize, Deserialize, Debug, Clone, Type)]
pub struct AppConfig {
    pub color_schema: String,
    pub contrast: f64,
    pub mode: String,
    pub resize_filter: String,
    pub fallback_color: String,
    pub prefer: String,
}

#[derive(Serialize, Deserialize, Debug, Clone, Type)]
pub struct TemplateConfig {
    pub input_path: String,
    pub output_path: Option<String>,
    pub pre_hook: String,
    pub post_hook: String,
}

impl Default for AppConfig {
    fn default() -> Self {
        Self {
            color_schema: "scheme-tonal-spot".to_string(),
            contrast: 0.0,
            mode: "dark".to_string(),
            resize_filter: "nearest".to_string(),
            fallback_color: "#1e1e2e".to_string(),
            prefer: "closest-to-fallback".to_string(),
        }
    }
}

impl Default for TemplateConfig {
    fn default() -> Self {
        Self {
            input_path: "~/.config/templates/input.css".to_string(),
            output_path: None,
            pre_hook: String::new(),
            post_hook: String::new(),
        }
    }
}

impl Default for ConfigToml {
    fn default() -> Self {
        Self {
            app: AppConfig::default(),
            templates: HashMap::from([("example".to_string(), TemplateConfig::default())]),
        }
    }
}

pub fn to_matugen_toml(config: &ConfigToml) -> Result<String, toml::ser::Error> {
    let mut content = toml::to_string(config)?;
    content.push_str("\n[config]\nversion_check = false\n");
    Ok(content)
}

pub const COLOR_SCHEMAS: &[&str] = &[
    "scheme-content",
    "scheme-expressive",
    "scheme-fidelity",
    "scheme-fruit-salad",
    "scheme-monochrome",
    "scheme-neutral",
    "scheme-rainbow",
    "scheme-tonal-spot",
    "scheme-vibrant",
];

pub const RESIZE_FILTERS: &[&str] = &["nearest", "triangle", "catmull-rom", "gaussian", "lanczos3"];

pub const PREFER_VALUES: &[&str] = &[
    "darkness",
    "lightness",
    "saturation",
    "less-saturation",
    "value",
    "closest-to-fallback",
];

pub const MODES: &[&str] = &["dark", "light"];

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn matugen_toml_round_trips_and_disables_version_check() {
        let content = to_matugen_toml(&ConfigToml::default()).unwrap();
        let table: toml::Table = toml::from_str(&content).unwrap();

        assert!(table.contains_key("app"));
        assert!(table.contains_key("templates"));
        assert_eq!(table["config"]["version_check"].as_bool(), Some(false));
        assert!(toml::from_str::<ConfigToml>(&content).is_ok());
    }
}
