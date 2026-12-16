{ pkgs, lib, ... }:

{
  packages = with pkgs; [
    webkitgtk_4_1
    gcc
    gnumake
    curl
    wget
    file
    xdotool
    openssl
    libayatana-appindicator
    librsvg
    jq
  ];

  # @tauri-apps/cli native binding needs liblzma at runtime
  env.LD_LIBRARY_PATH = lib.makeLibraryPath [ pkgs.xz ];

  languages.rust.enable = true;

  languages.javascript = {
    enable = true;
    pnpm.enable = true;
  };
}
