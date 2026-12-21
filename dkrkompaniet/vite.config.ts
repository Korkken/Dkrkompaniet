import { defineConfig } from 'vite';
import plugin from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [plugin()],
    base: '/dkrkompaniet/',
    server: {
        port: 64937,
    },
});
