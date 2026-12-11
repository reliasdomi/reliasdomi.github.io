import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Compila las islas de vidrio a ../assets/glass.js (GitHub Pages sirve el archivo tal cual, sin build).
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: '../assets',
    emptyOutDir: false,
    target: 'es2022',
    rollupOptions: {
      input: 'src/main.tsx',
      output: { entryFileNames: 'glass.js', format: 'es', codeSplitting: false },
    },
  },
})
