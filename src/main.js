import { ViteSSG } from 'vite-ssg'
import App from './app/App.vue'
import { routerOptions } from './app/router/index.js'
import './shared/styles/main.scss'

export const createApp = ViteSSG(App, routerOptions)
