<template>
    <div>
        <button @click="isShow = !isShow">显示/隐藏</button>
        <transition name="test">
            <div class="showBlock" v-show="isShow" ></div>
        </transition>
    </div>
</template>

<script>
export default {
    name: 'AnimationComponent',
    data() {
        return {
            isShow:true
        }
    }
}
</script>

<style scoped>
    .showBlock{
        width: 300px;
        height: 100px;
        background-color: skyblue;
    }
    .test-enter-active{
        animation: test 0.5s;
    }
    .test-leave-active{
        animation: test 0.5s reverse;
    }
    @keyframes test{
        from{
            opacity: 0;
            transform: translateX(-100%);
        }
        to{
            opacity: 1;
            transform: translateX(0);
        }
    }
</style>