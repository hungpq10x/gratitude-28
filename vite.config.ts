import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: '28 Ngày Biết Ơn',
        short_name: 'Biết Ơn',
        description:
          'Hành trình 28 ngày thực hành lòng biết ơn mỗi sáng và mỗi tối.',
        lang: 'vi',
        display: 'standalone',
        background_color: '#fffbeb',
        theme_color: '#d97706',
        icons: [
          { src: 'pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
    }),
  ],
})
