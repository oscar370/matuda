import { createStart } from "@tanstack/react-start";

// The SPA shell is prerendered in Node at build time, where Tauri does not
// exist: keep every route client-only so no loader touches `commands.*` there.
export const startInstance = createStart(() => ({ defaultSsr: false }));
