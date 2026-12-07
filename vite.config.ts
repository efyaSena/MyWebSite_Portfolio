import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/MyWebSite_Portfolio/',
  plugins: [react()],
  build: {
    rolldownOptions: {
      input: {
        main: 'index.html',
        writing: 'writing.html',
      },
    },
  },
})
