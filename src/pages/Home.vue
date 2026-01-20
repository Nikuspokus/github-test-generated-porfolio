<template>
  <div class="container mx-auto px-6 py-12">
    <Hero />
    <Projects />
    <Contact />
  </div>
</template>

<script>
import Hero from "../components/Hero.vue";
import Projects from "../components/Projects.vue";
import Contact from "../components/Contact.vue";

export default {
  name: "Home",
  components: { Hero, Projects, Contact },
};
</script>
