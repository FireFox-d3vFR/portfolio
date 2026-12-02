import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { verifyCspHashes } from './verify-csp.mjs';

// Astro évalue sa configuration avant de charger les fichiers .env.
const localEnv = loadEnv(process.env.NODE_ENV || 'production', process.cwd(), 'SITE_URL');
const publicAddress =
  process.env.SITE_URL || localEnv.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = publicAddress
  ? new URL(publicAddress.includes('://') ? publicAddress : 'https://' + publicAddress).origin
  : undefined;

export default defineConfig({
  site,
  output: 'static',
  integrations: [{ name: 'verify-csp', hooks: { 'astro:build:done': verifyCspHashes } }],
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
