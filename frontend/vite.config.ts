import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";

const host = process.env.TAURI_DEV_HOST;

export default defineConfig({
  clearScreen: false,
  plugins: [
    tailwindcss(),
    tanstackStart({
      spa: {
        enabled: true,
        // Tauri serves index.html as the entry point (default is /_shell.html)
        prerender: { outputPath: "/index.html" },
      },
    }),
    // Must come after the Start plugin
    viteReact(),
  ],
  server: {
    port: 3000,
    strictPort: true,
    host: host || false,
    hmr: host
      ? {
          protocol: "ws",
          host,
          port: 1421,
        }
      : undefined,

    watch: {
      ignored: ["**/src-tauri/**"],
    },
  },
  // TanStack Start's prerender fetches from the preview server's resolved URL;
  // binding to "localhost" can listen on ::1 while the URL says 127.0.0.1
  // (seen in the Arch CI container), so pin it to IPv4.
  preview: {
    host: "127.0.0.1",
  },
  envPrefix: ["VITE_", "TAURI_ENV_*"],
  build: {
    target: "esnext",
    minify: !process.env.TAURI_ENV_DEBUG ? "esbuild" : false,
    sourcemap: !!process.env.TAURI_ENV_DEBUG,
  },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
});
