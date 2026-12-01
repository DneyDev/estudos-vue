import { createApp } from 'vue'
import App from './App.vue'

// @ts-ignore Vite loads this CSS side-effect import at runtime.
import '@fortawesome/fontawesome-free/css/all.css'

createApp(App).mount('#app')