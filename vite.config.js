import { VitePWA } from 'vite-plugin-pwa';
import pkg from './package.json';

/** @type {import('vite').UserConfig} */
export default {
    build: {
        sourcemap: true,
    },
    server: {
        cors: true,
    },
    plugins: [
        VitePWA({
            registerType: 'autoUpdate',
            workbox: {
                globPatterns: ['**/*.{js,css,html,ico,png,svg,json,mcm,woff2}'],
                // 5MB
                maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
            },
            includeAssets: ['robots.txt', 'images/favicon-32x32.png'],
            manifest: {
                name: pkg.displayName,
                short_name: pkg.productName,
                description: pkg.description,
                theme_color: '#ffffff',
                icons: [],
                file_handlers: [{
                    action: "/",
                    accept: {
                        "application/octet-stream": [".bbl", ".bfl"],
                    },
                }],
            },
        }),
    ],
    define: {
        '__APP_VERSION__': JSON.stringify(pkg.version),
    },
}