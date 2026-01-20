<template>
  <section id="projects" class="py-12">
    <h3 class="text-2xl font-bold mb-6">Projets récents</h3>
    <div class="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      <ProjectCard
        v-for="project in projects"
        :key="project.id"
        :project="project"
      />
    </div>
  </section>
</template>

<script>
import ProjectCard from './ProjectCard.vue'
import projects from '../data/projects.js'

export default {
  name: 'Projects',
  components: { ProjectCard },
  data() {
    return { projects }
  }
}
</script>