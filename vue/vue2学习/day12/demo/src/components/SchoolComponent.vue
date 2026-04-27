<template>
    <div>
        <div>{{name}}</div>
        <div>{{address}}</div>
        <button @click="sendSchoolName">点我发送学校名</button>
    </div>
</template>

<script>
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
            this.getSchoolName(this.name)
        }
    },
    props:['getSchoolName']
}
</script>

<style>

</style>