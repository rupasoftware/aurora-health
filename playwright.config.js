import { defineConfig, devices } from '@playwright/test'

const preview = 'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort'

export default defineConfig({
  testDir: 'test/e2e',
  forbidOnly: Boolean(process.env.CI),
  workers: process.env.ACT ? 1 : 2,
  use: { baseURL: 'http://127.0.0.1:4173', trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: process.env.PLAYWRIGHT_PREBUILT === '1' ? preview : 'npm run build && ' + preview,
    env: { VITE_R2_IMAGES_URL: '' },
    url: 'http://127.0.0.1:4173',
  },
})
