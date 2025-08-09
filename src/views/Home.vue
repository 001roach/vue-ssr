<template>
	<div class="home">
		<h1>Home Page</h1>
		<p>This is the home page rendered with SSR</p>
	</div>
</template>
<script setup>
	function myFunc() {
		console.log('Hi')
	}
	const fn = a => {
		console.log(11)
	}
	let a = 1
</script>
