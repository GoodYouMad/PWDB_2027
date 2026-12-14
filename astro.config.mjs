import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'static',
  server: { host: '0.0.0.0', port: 4321 },
  build: { format: 'directory' },
  vite: {
    plugins: [tailwindcss()],
  },
});