<template>
  <TestComponent></TestComponent>
</template>

<script>
  //import {ref,reactive} from 'vue'
  import TestComponent from './components/TestComponent'
  export default {
    name: 'App',
    components: {
      TestComponent
    },
    setup(){          
      return {
        
      }
    }
  }
</script>

<style>
</style>
