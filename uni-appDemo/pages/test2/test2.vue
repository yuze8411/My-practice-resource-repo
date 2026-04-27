<template>
	<h1>{{n}}</h1>
	<button @click="n++">点我n++</button>
</template>

<script>
	import {ref} from 'vue'
	export default {
		name:"Test2",
		setup(){
			let n = ref(0)
			return {
				n
			}
		}
	}
</script>

<style>
</style>