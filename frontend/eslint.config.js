
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist', 'node_modules']),

  {
    files: ['**/*.{js,jsx}'],

    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],

    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },

    rules: {
      // Keep unused-variable detection, but don't block CI
      'no-unused-vars': 'warn',

      // Keep React Hooks checks
      'react-hooks/set-state-in-effect': 'warn',

      // Keep React Fast Refresh checks
      'react-refresh/only-export-components': 'warn',
    },
  },

  {
    // Node.js environment for Vite configuration
    files: ['vite.config.js'],

    languageOptions: {
      globals: globals.node,
    },
  },
])
