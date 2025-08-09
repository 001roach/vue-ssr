import { createApp } from 'vue'
import { createRouter } from './router'
import App from './App.vue'

// 创建应用实例
const app = createApp(App)
console.log(typeof window !== 'undefined')
// 创建路由实例
const router = createRouter('client')

// 挂载路由
app.use(router)

// 等待路由准备就绪
router.isReady().then(() => {
	// 挂载应用
	app.mount('#app')
})
