import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/**/*.ts"],
  outDir: "build",
  format: ["esm"],
  clean: true,
  bundle: false,
});
