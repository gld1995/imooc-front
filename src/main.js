import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { useREM } from './utils/flexible'
import mLibs from './libs'
import 'virtual:svg-icons-register'
import './styles/index.scss'
import store from './store'
import useTheme from './utils/theme'

useREM()
useTheme()
createApp(App).use(store).use(router).use(mLibs).mount('#app')
