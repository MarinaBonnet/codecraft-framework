import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: "src/js/index.js",
      formats: ["es"],
      fileName: "index",
    },
    outDir: "dist/js",
    emptyOutDir: false,
  },
});
