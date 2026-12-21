import { defineConfig } from 'vite';
import plugin from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [plugin()],
    base: 'https://korkken.github.io/Dkrkompaniet/',
    server: {
        port: 64937,
    },
});
