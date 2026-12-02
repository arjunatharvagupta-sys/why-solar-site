/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// Single-file build: the production site is one self-contained dist/index.html
// (JS + CSS inlined) — trivial to preview, host, or archive.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss(), viteSingleFile()],
  test: {
    environment: "jsdom",
    include: ["src/test/**/*.test.ts"],
  },
  build: {
    target: "es2022",
    chunkSizeWarningLimit: 600,
  },
});
