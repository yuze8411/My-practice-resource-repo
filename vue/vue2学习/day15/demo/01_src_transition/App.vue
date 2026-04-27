<template>
    <div>
        <AnimationComponent></AnimationComponent>
        <TransitionComponent></TransitionComponent>
    </div>
</template>

<script>
    import AnimationComponent from './components/AnimationComponent'
    import TransitionComponent from './components/TransitionComponent'
    export default {
        name:'App',
        components:{
            AnimationComponent,
            TransitionComponent
        }
    }
</script>

<style>

</style>