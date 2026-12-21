import { defineConfig } from 'vitest/config';
import path from 'path';

export default defineConfig({
    test: {
        environment: 'jsdom',
        testTimeout: 10000,
        globals: true,
        exclude: ['**/node_modules/**', '**/non_npm_dependencies/**'],
        setupFiles: ['./tests/setup.tsx'],
        deps: {
            optimizer: {
                client: {
                    include: ['@reduxjs/toolkit', 'react', 'react-dom'],
                },
            },
        },
    },
    resolve: {
        alias: {
            '^src/(.*)$': path.resolve(__dirname, './src/$1'),
        },
    },
});
