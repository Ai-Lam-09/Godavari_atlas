import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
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
