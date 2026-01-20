import { createApp } from 'vue'
import App from './App.vue'
import './assets/tailwind.css'

// Apply persisted theme or system preference
const saved = localStorage.getItem('theme')
const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches

if (saved === 'dark' || (!saved && prefersDark)) {
  document.documentElement.classList.add('dark')
} else {
  document.documentElement.classList.remove('dark')
}

createApp(App).mount('#app')