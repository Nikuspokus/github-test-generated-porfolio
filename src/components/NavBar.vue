<template>
  <header class="bg-white dark:bg-gray-800 shadow">
    <div class="container mx-auto px-6 py-4 flex items-center justify-between">
      <div class="flex items-center space-x-3">
        <div class="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">NK</div>
        <h1 class="text-lg font-semibold">Nikuspokus</h1>
      </div>

      <nav class="space-x-6 hidden md:flex items-center">
        <a href="#projects" class="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400">Projets</a>
        <a href="#contact" class="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400">Contact</a>

        <button
          @click="toggleTheme"
          class="ml-4 p-2 rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
          :aria-pressed="isDark"
          :title="isDark ? 'Désactiver le dark mode' : 'Activer le dark mode'"
        >
          <span v-if="isDark" class="sr-only">Light mode</span>
          <span v-else class="sr-only">Dark mode</span>
          <svg v-if="isDark" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-yellow-300" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zM4.22 4.22a1 1 0 011.42 0L6.64 5.2a1 1 0 11-1.42 1.42L4.22 5.64a1 1 0 010-1.42zM2 10a1 1 0 011-1h1a1 1 0 110 2H3a1 1 0 01-1-1zm8 7a1 1 0 011-1v-1a1 1 0 10-2 0v1a1 1 0 011 1zM15.78 4.22a1 1 0 010 1.42l-1 1.02a1 1 0 11-1.42-1.42l1-1.02a1 1 0 011.42 0zM17 9a1 1 0 100 2h1a1 1 0 100-2h-1zM14.36 14.36a1 1 0 010 1.42l-1 1.02a1 1 0 11-1.42-1.42l1-1.02a1 1 0 011.42 0zM6.64 14.8a1 1 0 11-1.42 1.42l-1-1.02a1 1 0 011.42-1.42l1 1.02z" />
            <path d="M10 5.5A4.5 4.5 0 1010 14.5 4.5 4.5 0 0010 5.5z" />
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-700 dark:text-gray-200" viewBox="0 0 20 20" fill="currentColor">
            <path d="M17.293 13.293A8 8 0 116.707 2.707 6 6 0 1017.293 13.293z" />
          </svg>
        </button>
      </nav>

      <div class="md:hidden">
        <!-- mobile menu placeholder -->
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: 'NavBar',
  data() {
    return {
      isDark: document.documentElement.classList.contains('dark')
    }
  },
  methods: {
    toggleTheme() {
      this.isDark = !this.isDark
      if (this.isDark) {
        document.documentElement.classList.add('dark')
        localStorage.setItem('theme', 'dark')
      } else {
        document.documentElement.classList.remove('dark')
        localStorage.setItem('theme', 'light')
      }
    }
  }
}
</script>