import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: { entry: "src/hearth-thermostat-card.ts", formats: ["es"], fileName: () => "hearth-thermostat-card.js" },
    outDir: "dist",
    target: "es2021",
    rolldownOptions: { output: { minify: true } },
  },
  test: { include: ["test/**/*.test.ts"] },
});
