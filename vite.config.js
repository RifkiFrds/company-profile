import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

export default defineConfig({
  plugins: [react(), viteSingleFile()],
  server: { host: '0.0.0.0', port: 5173, strictPort: true, allowedHosts: true },
  build: { target: 'es2018', cssCodeSplit: false, assetsInlineLimit: 100000000 },
});
