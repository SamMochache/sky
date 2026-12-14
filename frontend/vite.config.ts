import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const root = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        "book-a-pickup": resolve(root, 'pages/book-a-pickup/index.html'),
        "home": resolve(root, 'pages/home/index.html'),
        "laundry-website": resolve(root, 'pages/laundry-website/index.html'),
      },
    },
  },
})
