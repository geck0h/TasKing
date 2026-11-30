import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    ssr: "backend/src/server.ts",
    outDir: "dist/backend/",
    emptyOutDir: true,
    target: "node22",
    rollupOptions: {
      output: {
        format: "es"
      }
    }
  }
});
