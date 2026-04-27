<template>
    <div>
        <div>{{name}}</div>
        <div>{{age}}</div>
    </div>
</template>

<script>
export default {
    name: 'StudentComponent',
    data() {
        return {
            name: 'John Doe',
            age: 18
        }
    }
}
</script>

<style>

</style>