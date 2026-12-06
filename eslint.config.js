import js from '@eslint/js'
import vue from 'eslint-plugin-vue'
import globals from 'globals'

export default [
  { ignores: ['dist/**', 'test-results/**', 'playwright-report/**', '.vite-ssg-temp/**', '.lighthouseci/**', '.unlighthouse/**', '.wrangler/**'] },
  js.configs.recommended,
  ...vue.configs['flat/essential'],
  {
    files: ['src/**/*.{js,vue}'],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ['*.config.js', 'test/**/*.js', 'server/**/*.js', 'scripts/**/*.js', 'functions/**/*.js'],
    languageOptions: { globals: globals.node },
  },
]
