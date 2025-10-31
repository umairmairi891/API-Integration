import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),     tailwindcss()],
  
  server: {
    proxy: {
      '/users': {
        target: 'http://localhost:5000', // your backend port
        changeOrigin: true,
        secure: false,
      },
      '/posts':{
        target: 'http://localhost:5000', // Points to your single backend API
        changeOrigin: true,
        secure: false,
      },
      '/photos':{
        target: 'http://localhost:5000', // Points to your single backend API
        changeOrigin: true,
        secure: false,
      },
      '/tasks':{
        target: 'http://localhost:5000', // Points to your single backend API
        changeOrigin: true,
        secure: false,
      },
    },
  },
  


})
