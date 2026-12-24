import path from "node:path";
import { defineConfig } from "vite";

export default defineConfig(({ mode }) => {
  const isDev = mode === "development";

  return {
    build: {
      target: "node22",
      ssr: true,
      outDir: "dist",
      emptyOutDir: !isDev,
      sourcemap: isDev,
      minify: !isDev,
      watch: isDev
        ? {
            clearScreen: true,
            include: ["src/**/*.ts"],
          }
        : null,
      rolldownOptions: {
        input: {
          bundle: path.resolve(import.meta.dirname, "src/main.ts"),
        },
      },
    },
    resolve: {
      tsconfigPaths: true,
    },
  };
});
