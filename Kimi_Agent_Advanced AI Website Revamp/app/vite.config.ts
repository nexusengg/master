import path from "node:path"
import { defineConfig } from "vite"

// https://vite.dev/config/
export default defineConfig({
  base: './',
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      "@": path.resolve(process.cwd(), "./src"),
      "react-router-dom": path.resolve(process.cwd(), "./src/shims/react-router-dom.tsx"),
    },
  },
});
