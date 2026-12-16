use std::{error::Error, fs::File, io::Read, path::Path};

pub fn get_image_extension(path: &Path) -> Result<String, Box<dyn Error>> {
    let mut file = File::open(path)?;
    let mut buffer = [0; 16];

    file.read_exact(&mut buffer)?;

    let kind = infer::get(&buffer).ok_or("The image could not be inferred")?;

    Ok(kind.extension().to_string())
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::path::PathBuf;

    fn fixture(name: &str) -> PathBuf {
        Path::new(env!("CARGO_MANIFEST_DIR"))
            .join("tests/fixtures")
            .join(name)
    }

    #[test]
    fn detects_supported_formats() {
        for (file, ext) in [
            ("wall.png", "png"),
            ("wall.jpg", "jpg"),
            ("wall.webp", "webp"),
        ] {
            assert_eq!(get_image_extension(&fixture(file)).unwrap(), ext, "{file}");
        }
    }

    #[test]
    fn rejects_files_shorter_than_the_header() {
        assert!(get_image_extension(&fixture("tiny.bin")).is_err());
    }
}
