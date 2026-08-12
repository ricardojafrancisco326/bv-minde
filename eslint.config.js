import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import reactPlugin from 'eslint-plugin-react'
import eslintConfigPrettier from 'eslint-config-prettier'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist', 'node_modules']),
  {
    files: ['**/*.{js,jsx}'],
    plugins: {
      'react': reactPlugin,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    languageOptions: {
      globals: {
        ...globals.browser,
      },
      parserOptions: { 
        ecmaFeatures: { jsx: true } 
      },
    },
    rules: {
      // Ativa as regras recomendadas do JavaScript e React Hooks manualmente para a Flat Config
      ...js.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      
      // Configuração para o React moderno (não obriga a fazer import React from 'react')
      ...reactPlugin.configs['jsx-runtime'].rules,
      
      // Regra do Vite para Hot Reload
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
      
      // Opcional: Avisar sobre variáveis declaradas mas não usadas (bom para manter o código limpo)
      'no-unused-vars': 'warn',
    },
  },
  // Desativa todas as regras de formatação do ESLint que entrem em conflito com o Prettier
  eslintConfigPrettier,
])