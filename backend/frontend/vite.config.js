import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/static/frontend/dist/",
  build: {
    outDir: "../static/frontend/dist",
    emptyOutDir: true,
  },
});
