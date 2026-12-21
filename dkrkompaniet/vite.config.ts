import { defineConfig } from 'vite';
import plugin from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [plugin()],
    base: '/Dkrkompaniet/',
    server: {
        port: 64937,
    },
});
