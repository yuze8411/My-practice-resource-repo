<template>
    <div class="container">
        <slot></slot>       <!-- 默认插槽 --->
    </div>
</template>

<script>
    export default {
        name:'ListComponent'
    }
</script>

<style scoped>
    .container{
        display: flex;
    }
</style>