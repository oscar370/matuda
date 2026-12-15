<div align="center">

<img src="./assets/app-icon.png" alt="Matuda logo" width="96" />

# Matuda

**Desktop control panel for [Matugen](https://github.com/InioX/matugen) on Linux. It regenerates your Material You color templates every time the wallpaper changes.**

![Rust](https://img.shields.io/badge/Rust-000000?logo=rust&logoColor=white)
![Tauri](https://img.shields.io/badge/Tauri_2-24C8D8?logo=tauri&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-06B6D4?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/license-GPL--3.0-blue)

[**Download**](https://github.com/oscar370/matuda/releases) · [**Report a Bug**](https://github.com/oscar370/matuda/issues)

</div>

![Matuda service view](./docs/matuda-home.png)

---

## About the Project

Matugen generates color schemes from an image, but you have to run it by hand each time you change your wallpaper. You also have to install it with Cargo and edit its TOML config yourself. Matuda handles all of that. It downloads Matugen for you, lets you edit its templates from a GUI, and installs a small systemd user service that watches the wallpaper and runs Matugen whenever it changes. The app doesn't need to stay open.

**Status:** In development

## Features

- **Automatic theming:** a background daemon detects wallpaper changes and regenerates every template.
- **No Cargo required:** Matugen and the daemon are downloaded from their GitHub releases on first launch.
- **Template editor:** add, edit and delete Matugen templates (input/output paths, pre/post hooks) and global options like scheme, contrast, mode and fallback color.
- **Service control:** start, stop and restart the daemon, and see its live `systemctl` status and logs.
- **Update checks** for the daemon and Matugen, plus a one-click cleanup that removes the service and config.
- **Fallback handling:** unsupported image formats fall back to a configurable seed color.
- Light / dark theme.

## Tech Stack

| Layer          | Technology                                       | Why                                                                                    |
| -------------- | ------------------------------------------------ | -------------------------------------------------------------------------------------- |
| Desktop shell  | Tauri 2                                          | Native, lightweight binary with a Rust backend that can manage files and `systemctl`   |
| Frontend       | React 19 + TanStack Router / Form, Zustand       | Type-safe routing and forms with minimal global state                                  |
| UI             | HeroUI + TailwindCSS 4                           | Accessible components with an easy-to-theme token system                               |
| IPC            | tauri-specta                                     | Generates TypeScript bindings from Rust commands, so the frontend stays in sync        |
| Daemon         | Rust + `gio` (GSettings)                         | Listens to `org.gnome.desktop.background` signals instead of polling                   |
| Shared types   | `shared` crate                                   | One `ConfigToml` model used by both the app and the daemon                             |
| Tooling        | Cargo workspace, pnpm, Vite, ESLint, Prettier, devenv | Reproducible dev environment and a single workspace for both Rust crates and the UI |

## Architecture

```mermaid
flowchart LR
  UI[React UI] -- tauri-specta commands --> Backend[Tauri backend · AppManager]
  Backend -- writes --> Config[(~/.config/matuda/config.toml)]
  Backend -- installs / controls --> Service[systemd user service]
  Backend -- downloads --> GH[GitHub releases]
  Service --> Daemon[matuda daemon]
  GNOME[GNOME GSettings · picture-uri] -- change signal --> Daemon
  Daemon -- runs --> Matugen[matugen]
  Matugen -- reads --> Config
  Matugen -- renders --> Templates[Your templates]
```

On first launch the app downloads the `daemon` and `matugen` binaries into `~/.config/matuda/`, writes a default `config.toml`, and registers and starts `matuda-daemon.service` as a systemd user unit.

<details>
<summary>Project structure</summary>

```
.
├── daemon/              # Wallpaper watcher (Rust): GNOME watcher, Matugen runner
├── shared/              # Config types shared by the daemon and the app
├── frontend/
│   ├── src/             # React UI (routes, features, stores)
│   └── src-tauri/       # Tauri backend: commands, AppManager, systemd integration
├── scripts/             # Build local daemon/matugen binaries for development
└── .github/workflows/   # Release pipelines for the app and the daemon
```

</details>

## Getting Started

### Requirements

- Linux with **systemd** (user services)
- **GNOME**, currently the only supported desktop environment

### Installation

Download the `.deb`, `.rpm` or `.AppImage` from the [latest release](https://github.com/oscar370/matuda/releases), install it and launch Matuda. The app sets up the daemon and Matugen on first run.

## Development

### Prerequisites

- Rust >= 1.92 and Cargo
- Node.js and pnpm
- Tauri system dependencies (WebKitGTK 4.1, librsvg, etc.). See the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/).
- _(Optional)_ Nix + [devenv](https://devenv.sh), which provides all of the above

### Setup

```bash
git clone https://github.com/oscar370/matuda.git
cd matuda
pnpm install
pnpm tauri dev
```

In development builds the app doesn't download binaries from GitHub. It copies them from `dist/` instead. `pnpm dev` runs `scripts/setup-dev.sh`, which builds the daemon and installs Matugen with Cargo into `dist/` if they're missing.

**With devenv:**

```bash
devenv shell
pnpm install && pnpm tauri dev
```

### Scripts

| Command           | Description                                            |
| ----------------- | ------------------------------------------------------ |
| `pnpm tauri dev`  | Run the desktop app in development mode                |
| `pnpm tauri build`| Build the app bundles (`.deb`, `.rpm`, `.AppImage`)    |
| `pnpm dev`        | Prepare local binaries and start the Vite dev server   |
| `pnpm build`      | Build the frontend                                     |
| `pnpm lint`       | Run ESLint                                             |
| `pnpm format`     | Format the code with Prettier                          |
| `pnpm check`      | Lint and check formatting                              |

## License

Distributed under the GPL-3.0 License. See [`LICENSE`](./LICENSE) for details.
