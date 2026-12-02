import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Served from a domain root by default (Netlify, nginx, `npm run preview`).
// GitHub Pages serves from /<repo>/, so the Pages workflow sets VITE_BASE.
// Keeping it an env var means the same config works for both.
const base = process.env.VITE_BASE || '/';

export default defineConfig({
    base,
    plugins: [react()],
    server: {
        port: 5174,
        strictPort: true,
    },
    build: {
        rollupOptions: {
            output: {
                manualChunks: {
                    'vendor-react':   ['react', 'react-dom', 'react-router-dom'],
                    'vendor-leaflet': ['leaflet', 'react-leaflet', 'leaflet.markercluster'],
                    'vendor-charts':  ['recharts'],
                    'vendor-motion':  ['framer-motion'],
                    'vendor-xlsx':    ['xlsx', 'html2canvas'],
                    'vendor-pdf':     ['jspdf', 'jspdf-autotable'],
                },
            },
        },
        chunkSizeWarningLimit: 900,
    },
})
