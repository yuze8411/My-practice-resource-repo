import { createRouter, createWebHistory } from "vue-router";
import initDemo1 from "@/views/initDemo1.vue";
import rectDemo2 from "@/views/rectDemo2.vue";
import pathDemo3 from "@/views/pathDemo3.vue";
import lineDemo4 from "@/views/lineDemo4.vue";
import articleDemo5 from "@/views/articleDemo5.vue";
import quadraticCurveTo6 from "@/views/quadraticCurveTo6.vue";
import OOO1origin from "@/views/OOO1origin.vue";
const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      redirect: "/initDemo1",
    },
    {
      path: "/initDemo1",
      component: initDemo1,
    },
    {
      path: "/rectDemo2",
      component: rectDemo2,
    },
    {
      path: "/pathDemo3",
      component: pathDemo3,
    },
    {
      path: "/lineDemo4",
      component: lineDemo4,
    },
    {
      path: "/articleDemo5",
      component: articleDemo5,
    },
    {
      path: "/quadraticCurveTo6",
      component: quadraticCurveTo6,
    },
    {
      path: "/OOO1origin",
      component: OOO1origin,
    },
  ],
});

export default router;
