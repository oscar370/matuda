{ pkgs, ... }:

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
  ];

  languages.rust.enable = true;

  languages.javascript = {
    enable = true;
    pnpm.enable = true;
  };
}
