import { defineConfig } from "vite";
import path from "path";

export default defineConfig({
  build: {
    lib: {
      entry: path.resolve(__dirname, "server/node-build.ts"), // server entry
      fileName: () => "production.mjs", // output filename
      formats: ["es"], // ESM output
    },
    outDir: "dist/server", // server build folder
    target: "node22", // match local Node version
    ssr: true, // enable SSR build
    rollupOptions: {
      external: [
        // Node.js built-ins
        "fs",
        "path",
        "url",
        "http",
        "https",
        "os",
        "crypto",
        "stream",
        "util",
        "events",
        "buffer",
        "querystring",
        "child_process",
        // External dependencies
        "express",
        "cors",
        "dotenv",
      ],
      output: {
        format: "es",
        entryFileNames: "production.mjs", // ensures correct entry file
        // Avoid top-level `require()` calls by keeping exports intact
        exports: "named",
      },
    },
    minify: false,
    sourcemap: true,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./client"),
      "@shared": path.resolve(__dirname, "./shared"),
    },
  },
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
});
