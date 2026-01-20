<template>
  <footer class="bg-white dark:bg-gray-800 border-t dark:border-gray-700 mt-12">
    <div class="container mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between">
      <div class="text-sm text-gray-600 dark:text-gray-300">© {{ new Date().getFullYear() }} Nikuspokus — Développeur Frontend</div>
      <div class="flex items-center gap-4 mt-4 md:mt-0">
        <a class="text-indigo-600 hover:underline" href="mailto:ton.email@example.com">ton.email@example.com</a>
        <a class="text-gray-600 dark:text-gray-300 hover:text-indigo-600" href="#" target="_blank">GitHub</a>
        <a class="text-gray-600 dark:text-gray-300 hover:text-indigo-600" href="#" target="_blank">LinkedIn</a>
      </div>
    </div>
  </footer>
</template>

<script>
export default { name: 'Footer' }
</script>