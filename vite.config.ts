import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import {resolve} from 'node:path';
export default defineConfig({plugins:[react()],base:process.env.PAGES_BASE_PATH||'./',build:{rollupOptions:{input:{index:resolve('index.html'),tv:resolve('tv.html')}}}});
