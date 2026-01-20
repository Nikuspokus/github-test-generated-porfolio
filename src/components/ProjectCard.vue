<template>
  <article class="bg-white dark:bg-gray-800 rounded-lg shadow p-5 flex flex-col">
    <div class="h-40 bg-gray-100 dark:bg-gray-700 rounded-md mb-4 flex items-center justify-center">
      <span class="text-gray-400 dark:text-gray-300">Image / GIF</span>
    </div>
    <h4 class="font-semibold text-lg mb-2">{{ project.title }}</h4>
    <p class="text-gray-600 dark:text-gray-300 flex-grow">{{ project.description }}</p>
    <div class="mt-4 flex items-center justify-between">
      <div class="text-sm text-gray-500 dark:text-gray-400">{{ project.tech.join(' • ') }}</div>
      <div class="space-x-2">
        <a :href="project.demo" target="_blank" class="text-indigo-600 hover:underline">Demo</a>
        <a :href="project.source" target="_blank" class="text-indigo-600 hover:underline">Code</a>
      </div>
    </div>
  </article>
</template>

<script>
export default {
  name: 'ProjectCard',
  props: { project: Object }
}
</script>