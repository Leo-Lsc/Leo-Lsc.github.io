import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://sichenglai.com",
  vite: {
    plugins: [tailwindcss()],
  },
});
