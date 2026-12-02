import { fileURLToPath, URL } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'
import { sitePages } from './vite/sitePages'

export default defineConfig({
  plugins: [vue(), sitePages()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  css: {
    preprocessorOptions: {
      scss: { additionalData: '@use "@/styles/mixins" as *;\n' },
    },
  },
  test: {
    include: ['src/**/*.test.ts'],
  },
})
