import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/agenda-contactos/' // 👈 AQUÍ VA EL NOMBRE DE TU REPO
})