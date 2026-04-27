<template>
  <h1>好好</h1>
</template>

<script>
    export default {
        name: 'propsTest',
        props:['data'],
        setup(props) {
            console.log(props.data)
        }
    }
</script>

<style>

</style>