// Application entry point: create the Vue app, install the router, and mount the shell.
import { createApp } from 'vue'
import AppShell from './app/layout/Shell.vue'
import { router } from './app/router/index.js'
import './shared/styles/main.scss'
import { imageUrl } from './shared/ui/imageUrl.js'

document.documentElement.style.setProperty('--clinic-lobby-image', `url("${imageUrl('clinic/clinic-lobby.webp')}")`)

const app = createApp(AppShell)
app.use(router)
app.mount('#app')
