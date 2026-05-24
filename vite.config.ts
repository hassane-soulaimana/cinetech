import { defineConfig } from "vite";

export default defineConfig({
  // Keep the root at project root so Vite picks up index.html and friends.
  root: ".",
  // Use relative asset paths for static hosting (Plesk).
  base: "./",
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: "index.html",
        movies: "movies.html",
        series: "series.html",
        details: "details.html",
        search: "search.html",
        favorites: "favorites.html"
      }
    }
  }
});
