import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import basicSsl from "@vitejs/plugin-basic-ssl";
import { qrcode } from "vite-plugin-qrcode";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    mode === "mobile" && qrcode(),
    mode === "mobile" && basicSsl(), // On mobile browser voice recognition often works only with https
    (mode === "development" || mode === "mobile") && componentTagger(),
  ].filter(Boolean),
  publicDir: "assets",
  build: {
    outDir: "public",
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
