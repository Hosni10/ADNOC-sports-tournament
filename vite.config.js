import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'esnext',
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('react-dom') || id.includes('react-router')) return 'react-vendor';
          if (id.includes('framer-motion')) return 'framer';
          if (id.includes('recharts') || id.includes('react-is')) return 'charts';
        },
      },
    },
  },
  optimizeDeps: {
    include: ['framer-motion'],
  },
})
