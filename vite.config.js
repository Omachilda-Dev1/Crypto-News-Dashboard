import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/cg': {
        target: 'https://api.coingecko.com/api/v3',
        changeOrigin: true,
        rewrite: path => path.replace(/^\/cg/, ''),
      },
      '/altme': {
        target: 'https://api.alternative.me',
        changeOrigin: true,
        rewrite: path => path.replace(/^\/altme/, ''),
      },
    },
  },
})
