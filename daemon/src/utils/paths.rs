use gio::prelude::FileExt;
use std::path::{Path, PathBuf};

pub fn get_clean_uri(uri: String) -> PathBuf {
    if uri.starts_with("file://")
        && let Some(path) = gio::File::for_uri(&uri).path()
    {
        return path;
    }

    PathBuf::from(uri.strip_prefix("file://").unwrap_or(&uri))
}

pub fn ensure_path_exists(path: &Path) -> Result<(), std::string::String> {
    if !path.exists() {
        return Err("The path does not exist".into());
    }

    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn strips_file_scheme() {
        assert_eq!(
            get_clean_uri("file:///a/b.png".into()),
            PathBuf::from("/a/b.png")
        );
    }

    #[test]
    fn keeps_plain_paths() {
        assert_eq!(get_clean_uri("/a/b.png".into()), PathBuf::from("/a/b.png"));
    }

    #[test]
    fn decodes_percent_encoding() {
        assert_eq!(
            get_clean_uri("file:///a/my%20wall.png".into()),
            PathBuf::from("/a/my wall.png")
        );
    }
}
