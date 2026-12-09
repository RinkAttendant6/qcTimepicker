import js from '@eslint/js';
import globals from 'globals';
import { defineConfig } from 'eslint/config';
import eslintConfigPrettier from 'eslint-config-prettier/flat';
import eslintPluginQunitRecommended from 'eslint-plugin-qunit/configs/recommended';

export default defineConfig([
    {
        files: ['src/**/*.{js,mjs}'],
        plugins: { js },
        extends: [js.configs.recommended, eslintConfigPrettier],
        languageOptions: { globals: globals.browser },
    },
    {
        files: ['test/**/*.{js,mjs}'],
        plugins: { js },
        extends: [
            js.configs.recommended,
            eslintPluginQunitRecommended,
            eslintConfigPrettier,
        ],
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.qunit,
            },
        },
    },
    {
        ignores: ['coverage/', 'dist/'],
    },
]);
