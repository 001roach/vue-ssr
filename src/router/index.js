import { createRouter as _createRouter, createWebHistory, createMemoryHistory } from 'vue-router'
import Home from '../views/Home.vue'
import About from '../views/About.vue'

// 根据环境创建不同的路由实例
export function createRouter(type) {
	return _createRouter({
		// 客户端使用history模式，服务端使用内存模式
		history: type === 'client' ? createWebHistory() : createMemoryHistory(),
		routes: [
			{
				path: '/',
				name: 'Home',
				component: Home
			},
			{
				path: '/about',
				name: 'About',
				component: About
			}
		]
	})
}
