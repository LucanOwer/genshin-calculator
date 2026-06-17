import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@core": fileURLToPath(new URL("./src/core", import.meta.url)),
      "@data": fileURLToPath(new URL("./src/data", import.meta.url)),
      "@ui": fileURLToPath(new URL("./src/ui", import.meta.url)),
    },
  },
  // Tauri-friendly defaults (used later when we add the desktop wrapper).
  // Tauri expects a fixed port and no clearing of the screen.
  clearScreen: false,
  server: { port: 1420, strictPort: false },
});
