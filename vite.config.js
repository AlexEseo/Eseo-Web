// Vite settings: React, Tailwind, the "@" shortcut for the src folder,
// and two HTML files: index.html (home) and page.html (the template for every other page).
// scripts/prerender.mjs then makes one HTML file per page from the list in src/lib/pages.js, so every address works
// on static hosting. It reads the "manifest" (which code file belongs to which page) and deletes it afterwards.
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, 'src') },
  },
  build: {
    manifest: true,
    rollupOptions: {
      input: {
        main: path.resolve(import.meta.dirname, 'index.html'),
        page: path.resolve(import.meta.dirname, 'page.html'),
      },
    },
  },
})
