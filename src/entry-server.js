import { createSSRApp } from 'vue'
import { createRouter } from './router'
import { renderToString } from '@vue/server-renderer'
import App from './App.vue'

export async function render(url) {
	// 创建SSR应用实例
	const app = createSSRApp(App)
	console.log(typeof window)

	// 创建路由实例
	const router = createRouter('server')

	// 挂载路由
	app.use(router)

	// 导航到请求的URL
	await router.push(url)
	await router.isReady()

	// 渲染应用为HTML字符串
	const appHtml = await renderToString(app)

	// 生成预加载链接
	const preloadLinks = ''

	return {
		appHtml,
		preloadLinks
	}
}
