import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), '');
    const apiPort = process.env.CAMPUSPATH_API_PORT || env.PORT || '3000';

    return {
        root: 'client',

        server: {
            port: 5173,
            proxy: {
                '/api': `http://127.0.0.1:${apiPort}`
            }
        },

        build: {
            outDir: '../dist',
            emptyOutDir: true
        }
    };
});