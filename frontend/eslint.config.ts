import js from "@eslint/js";
import jsxA11y from "eslint-plugin-jsx-a11y";
import solid from "eslint-plugin-solid/configs/typescript";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig([
  globalIgnores(["dist", "src-tauri", "src/lib/bindings.ts"]),
  js.configs.recommended,
  tseslint.configs.recommended,
  jsxA11y.flatConfigs.recommended,
  solid as never,
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    rules: {},
  },
  {
    // eslint-plugin-solid targets Solid 1 semantics and flags valid Solid 2 code
    // (store APIs from "solid-js", handlers inside Portal, onSettled, makePersisted)
    rules: {
      "solid/imports": "off",
      "solid/reactivity": "off",
    },
  },
]);
