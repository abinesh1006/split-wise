import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    headers: {
      // Fix COOP policy for Firebase Auth popups
      'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
      'Cross-Origin-Embedder-Policy': 'unsafe-none'
    }
  },
  build: {
    outDir: "build",
    sourcemap: false,  // Disable source maps in production
    esbuild: {
      minify: true,    // Enable minification for the JavaScript code
      target: "es2020", // You can set the target version of JavaScript (optional)
    },
  },
});