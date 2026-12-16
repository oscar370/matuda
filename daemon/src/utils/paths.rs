use std::path::{Path, PathBuf};

pub fn get_clean_uri(uri: String) -> PathBuf {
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
    #[ignore = "percent-encoded uris are not decoded yet"]
    fn decodes_percent_encoding() {
        assert_eq!(
            get_clean_uri("file:///a/my%20wall.png".into()),
            PathBuf::from("/a/my wall.png")
        );
    }
}
