<template>
  <div class="min-h-screen flex flex-col bg-gray-50 text-gray-800 dark:bg-gray-900 dark:text-gray-100">
    <NavBar />
    <main class="flex-grow container mx-auto px-6 py-12">
      <Hero />
      <Projects />
      <Contact />
    </main>
    <Footer />
  </div>
</template>

<script>
import NavBar from './components/NavBar.vue'
import Hero from './components/Hero.vue'
import Projects from './components/Projects.vue'
import Contact from './components/Contact.vue'
import Footer from './components/Footer.vue'

export default {
  name: 'App',
  components: { NavBar, Hero, Projects, Contact, Footer }
}
</script>