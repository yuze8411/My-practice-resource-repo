<template>
    <div>
        <div>{{name}}</div>
        <div>{{age}}</div>
    </div>
</template>

<script>
import pubsub from 'pubsub-js'  
export default {
    name: 'StudentComponent',
    data() {
        return {
            name: 'John Doe',
            age: 18
        }
    },
    mounted(){
        pubsub.subscribe('getSchoolName',(msgName,data)=>{
            console.log(data)
        })
    }
}
</script>

<style>

</style>