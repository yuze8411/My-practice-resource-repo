<template>
    <div>
        <div>{{name}}</div>
        <div>{{address}}</div>
        <button @click="sendSchoolName">点我发送学校名</button>
    </div>
</template>

<script>
import pubsub from 'pubsub-js'  // 引入的pubsub为一个对象
export default {
    name: 'SchoolComponent',
    data() {
        return {
            name: 'Greenwood High',
            address: '北京'
        }
    },
    methods: {
        sendSchoolName() {
            pubsub.publish('getSchoolName',this.name)
        }
    }
}
</script>

<style>

</style>