import { createApp } from 'vue'
import AppShell from './app/layout/Shell.vue'
import { router } from './app/router/index.js'
import './shared/styles/main.css'

const app = createApp(AppShell)
app.use(router)
app.mount('#app')
