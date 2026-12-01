import '@fontsource-variable/red-hat-display/wght.css'
import '@fontsource-variable/red-hat-text/wght.css'
import './styles/main.scss'

import { createApp } from 'vue'
import App from './App.vue'
import { i18n } from './locales'
import { router } from './router'

createApp(App).use(router).use(i18n).mount('#app')
