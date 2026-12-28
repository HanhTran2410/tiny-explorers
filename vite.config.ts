import { existsSync, readFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

const readJson = (path: string) => JSON.parse(readFileSync(path, 'utf8'));

const pkg = readJson('package.json');
const content = readJson('public/content/manifest.json');
const notes = existsSync('release-notes.json') ? readJson('release-notes.json') : {};
const builtAt = new Date().toISOString();

// version.json is fetched with no-store by the app to tell whether a newer build is online.
// It is kept out of the service worker precache so it is always read from the network.
function versionFile(): Plugin {
  return {
    name: 'tiny-explorers-version-file',
    apply: 'build',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'version.json',
        source: JSON.stringify({ app: pkg.version, content: content.contentVersion, builtAt, notes }, null, 2),
      });
    },
  };
}

export default defineConfig({
  base: './',
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
    __BUILT_AT__: JSON.stringify(builtAt),
  },
  plugins: [
    react(),
    versionFile(),
    VitePWA({
      registerType: 'prompt',
      injectRegister: false,
      manifest: {
        name: 'Tiny Explorers',
        short_name: 'Tiny Explorers',
        description: 'English and thinking games for kids aged 3 to 5',
        display: 'fullscreen',
        orientation: 'landscape',
        background_color: '#fff4e3',
        theme_color: '#e0703f',
        start_url: './',
        scope: './',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,svg,json,webp,m4a}'],
        globIgnores: ['version.json'],
        cleanupOutdatedCaches: true,
      },
    }),
  ],
  server: { host: true },
});
