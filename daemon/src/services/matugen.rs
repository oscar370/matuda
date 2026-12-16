use crate::models::args::Args;
use shared::ConfigToml;
use std::{error::Error, ffi::OsString, path::Path, process::Command};

pub fn image_args(image: &Path, args: &Args, config: &ConfigToml) -> Vec<OsString> {
    let mut argv: Vec<OsString> = vec!["image".into(), image.into()];
    argv.extend(
        [
            "-t",
            &config.app.color_schema,
            "--contrast",
            &config.app.contrast.to_string(),
            "-m",
            &config.app.mode,
            "-r",
            &config.app.resize_filter,
            "-c",
            &args.config_path,
            "--fallback-color",
            &config.app.fallback_color.replace('#', ""),
            "--prefer",
            &config.app.prefer,
        ]
        .map(OsString::from),
    );
    argv
}

pub fn fallback_args(args: &Args, config: &ConfigToml) -> Vec<OsString> {
    [
        "color",
        "hex",
        &config.app.fallback_color.replace('#', ""),
        "-t",
        &config.app.color_schema,
        "--contrast",
        &config.app.contrast.to_string(),
        "-m",
        &config.app.mode,
        "-r",
        &config.app.resize_filter,
        "-c",
        &args.config_path,
    ]
    .map(OsString::from)
    .to_vec()
}

fn run(bin: &str, argv: &[OsString]) -> Result<(), Box<dyn Error>> {
    let status = Command::new(bin).args(argv).status()?;

    if !status.success() {
        return Err("Failed to execute Matugen".into());
    }

    println!("[INFO] Matugen command completed with {}", status);
    Ok(())
}

pub fn generate_colors(
    image_path: &Path,
    args: &Args,
    config: &ConfigToml,
) -> Result<(), Box<dyn Error>> {
    run(&args.matugen_path, &image_args(image_path, args, config))
}

pub fn generate_with_fallback(args: &Args, config: &ConfigToml) -> Result<(), Box<dyn Error>> {
    run(&args.matugen_path, &fallback_args(args, config))
}

#[cfg(test)]
mod tests {
    use super::*;

    fn args() -> Args {
        Args {
            config_path: "/cfg/config.toml".into(),
            matugen_path: "matugen".into(),
        }
    }

    fn strings(argv: Vec<OsString>) -> Vec<String> {
        argv.into_iter().map(|a| a.into_string().unwrap()).collect()
    }

    #[test]
    fn builds_image_args() {
        let argv = image_args(Path::new("/tmp/wall.png"), &args(), &ConfigToml::default());

        assert_eq!(
            strings(argv),
            [
                "image",
                "/tmp/wall.png",
                "-t",
                "scheme-tonal-spot",
                "--contrast",
                "0",
                "-m",
                "dark",
                "-r",
                "nearest",
                "-c",
                "/cfg/config.toml",
                "--fallback-color",
                "1e1e2e",
                "--prefer",
                "closest-to-fallback",
            ]
        );
    }

    #[test]
    fn builds_fallback_args() {
        let argv = fallback_args(&args(), &ConfigToml::default());

        assert_eq!(
            strings(argv),
            [
                "color",
                "hex",
                "1e1e2e",
                "-t",
                "scheme-tonal-spot",
                "--contrast",
                "0",
                "-m",
                "dark",
                "-r",
                "nearest",
                "-c",
                "/cfg/config.toml",
            ]
        );
    }
}
