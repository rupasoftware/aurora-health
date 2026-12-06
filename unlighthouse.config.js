import { desktopConfig } from 'lighthouse'
import { chromium } from 'playwright'
import { routes } from './src/app/router/routes.js'

export default {
  urls: routes.map(({ path }) => path),
  scanner: { dynamicSampling: false, throttle: true },
  puppeteerClusterOptions: { maxConcurrency: 1 },
  puppeteerOptions: {
    executablePath: process.env.CHROME_PATH || chromium.executablePath(),
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  },
  lighthouseOptions: {
    onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    ...(process.env.UNLIGHTHOUSE_DEVICE === 'desktop' && {
      throttlingMethod: 'simulate',
      throttling: desktopConfig.settings.throttling,
    }),
  },
  ci: { budget: 95, reporter: 'jsonExpanded' },
}
