import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { SITE_URL } from "./src/siteUrl";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  // the path part of the live address (GitHub Pages serves this repo in a folder)
  base: mode === "production" ? new URL(SITE_URL).pathname : "/",
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  // The home motion chunk is lazy: without this a cold dev cache finds them late and reloads mid-render.
  optimizeDeps: {
    include: ["gsap", "gsap/ScrollTrigger", "@gsap/react", "lenis"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
