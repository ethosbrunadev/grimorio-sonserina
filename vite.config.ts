import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// base relativa: funciona em qualquer endereço (ex.: usuario.github.io/grimorio-sonserina/)
export default defineConfig({ base: './', plugins: [react()] })
