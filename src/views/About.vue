<template>
	<div class="about">
		<!-- <h1>About Page</h1>
		<p>This is the about page rendered with SSR</p> -->
		<Suspense timeout="2000">
			<template #default>
				<myComponent />
			</template>
			<template #fallback>
				<!-- 加载时展示的组件 -->
				<div>加载中。。。</div>
			</template>
		</Suspense>
		<!-- <myComponent /> -->
	</div>
</template>
<script setup>
	import { defineAsyncComponent } from 'vue'
	import fooComponent from './pages/fooComponent.vue'
	import errorComponent from './pages/errorComponent.vue'
	const myComponent = defineAsyncComponent({
		loader: () =>
			new Promise((resolve) => {
				setTimeout(() => {
					resolve(import('./pages/defineComponent.vue'))
				}, 3000)
			}),
		loadingComponent: fooComponent,
		// delay: 200,
		errorComponent: errorComponent,
		timeout: 1000
		// suspensible: false
	})
</script>
