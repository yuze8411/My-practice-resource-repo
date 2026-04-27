<template>
    <div>
        <button @click="isShow = !isShow">显示/隐藏</button>
        <transition 
            appear
            name="animate__animated animate__bounce"
            enter-active-class="animate__rollIn"
            leave-active-class="animate__rollOut"    
        >
            <div class="showBlock" v-show="isShow" ></div>
        </transition>
        <button @click="isShow2 = !isShow2">显示/隐藏</button>
        <transition-group 
            name="animate__animated animate__bounce"
            appear
            enter-active-class="animate__rollIn"
            leave-active-class="animate__rollOut"    
        >
            <div class="showBlock" v-show="isShow2" key="1"></div>
            <div class="showBlock" v-show="!isShow2" key="2"></div>
        </transition-group>
    </div>
</template>

<script>
import 'animate.css'
export default {
    name: 'TransitionComponent',
    data() {
        return {
            isShow:true,
            isShow2:true
        }
    }
}
</script>

<style scoped>
    .showBlock{
        width: 300px;
        height: 100px;
        background-color: skyblue;
        transition: all 0.5s linear;
    }
    .test-enter,.test-leave-to{
        transform: translateX(-100%);
    }
    .test-enter-to,.test-leave{
        transform: translateX(0);
    }
</style>