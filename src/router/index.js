import { createRouter, createWebHistory } from "vue-router";
import Home from "../pages/Home.vue";
import Demo from "../pages/Demo.vue";

const routes = [
  { path: "/", name: "Home", component: Home },
  { path: "/demo", name: "Demo", component: Demo },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash, behavior: "smooth" };
    }
    return { top: 0 };
  },
});

export default router;
