import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { visualizer } from 'rollup-plugin-visualizer'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export default defineConfig({
	plugins: [
		react(),
		tailwindcss(),
		VitePWA({
			registerType: 'autoUpdate',

			manifest: {
				name: 'Auto Leasing',
				short_name: 'Auto Leasing',
				start_url: '/',
				display: 'standalone',
				background_color: '#F5F7F2',
				theme_color: '#1C1C1C',
				orientation: 'portrait',
				icons: [
					{
						src: '/apple-touch-icon.png',
						sizes: '180x180',
						type: 'image/png',
						purpose: 'any maskable',
					},
					{
						src: '/web-app-manifest-192x192.png',
						sizes: '192x192',
						type: 'image/png',
					},
					{
						src: '/web-app-manifest-512x512.png',
						sizes: '512x512',
						type: 'image/png',
						purpose: 'any maskable',
					},
				],
			},

			workbox: {
				globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],

				runtimeCaching: [
					{
						urlPattern: /^https?.*/,
						handler: 'NetworkFirst',
						options: {
							cacheName: 'api-cache',
							expiration: {
								maxEntries: 50,
								maxAgeSeconds: 60 * 60 * 24,
							},
							networkTimeoutSeconds: 10,
						},
					},
				],
			},

			devOptions: {
				enabled: true,
				type: 'module',
			},
		}),

		visualizer({
			open: true,
			filename: 'dist/stats.html',
			gzipSize: true,
		}),
	],

	resolve: {
		alias: {
			'@': path.resolve(__dirname, './src'),
			'@/components': path.resolve(__dirname, './src/components'),
			'@/pages': path.resolve(__dirname, './src/pages'),
			'@/api': path.resolve(__dirname, './src/api'),
			'@/store': path.resolve(__dirname, './src/store'),
			'@/types': path.resolve(__dirname, './src/types'),
			'@/hooks': path.resolve(__dirname, './src/hooks'),
			'@/utils': path.resolve(__dirname, './src/utils'),
			'@/features': path.resolve(__dirname, './src/features'),
			'@/entities': path.resolve(__dirname, './src/entities'),
			'@/shared': path.resolve(__dirname, './src/shared'),
			'@/widgets': path.resolve(__dirname, './src/widgets'),
		},
	},

	server: {
		host: true,
		proxy: {
			'/uploads': {
				target: 'http://localhost:3000',
				changeOrigin: true,
				secure: false,
			},
		},
	},
})
