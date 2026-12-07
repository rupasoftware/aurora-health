import { websiteLint } from './config/eslint-base.js'

export default websiteLint({
  ignoredPaths: ['.vite-ssg-temp/**','.lighthouseci/**','.unlighthouse/**','.wrangler/**'],
})
