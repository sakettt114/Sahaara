/// <reference types="vitest/config" />
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { isIP } from 'node:net';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const phoneHost = process.env.SAHAARA_PHONE_HOST;
const certDir = process.env.SAHAARA_PHONE_CERT_DIR;
if ((phoneHost || certDir) && (!phoneHost || !certDir || isIP(phoneHost) !== 4)) {
  throw new Error('Use scripts/phone-https.sh to configure local phone HTTPS.');
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    strictPort: true,
    host: phoneHost || 'localhost',
    https: certDir ? {
      cert: readFileSync(join(certDir, 'server.pem')),
      key: readFileSync(join(certDir, 'server.key')),
      minVersion: 'TLSv1.2',
    } : undefined,
    proxy: phoneHost ? { '/v1': { target: 'http://localhost:3001' } } : undefined,
  },
  test: {
    environment: 'jsdom',
    globals: false,
    setupFiles: ['./src/test/setup.ts'],
    css: false,
  },
});
