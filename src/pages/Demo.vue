<template>
  <section class="container mx-auto px-6 py-12">
    <div class="max-w-4xl mx-auto">
      <header class="mb-8">
        <h1 class="text-3xl md:text-4xl font-extrabold mb-2">Page Demo</h1>
        <p class="text-gray-600 dark:text-gray-300">
          Une mini démo interactive : compteur, animations et exemples d'UI
          réactives.
        </p>
      </header>

      <div class="grid gap-6 md:grid-cols-2">
        <div class="card p-6 flex flex-col items-center">
          <div class="text-sm text-gray-500 dark:text-gray-400 mb-2">
            Compteur interactif
          </div>
          <div class="text-5xl font-bold mb-4 motion-safe:animate-fade-up-slow">
            {{ count }}
          </div>

          <div class="flex gap-3">
            <button @click="decrement" class="btn-outline">-</button>
            <button @click="reset" class="btn-primary">Reset</button>
            <button @click="increment" class="btn-outline">+</button>
          </div>

          <div class="mt-4 text-sm text-gray-600 dark:text-gray-300">
            Tu peux incrémenter / décrémenter le compteur.
          </div>
        </div>

        <div class="card p-6">
          <div class="flex items-center justify-between mb-4">
            <div>
              <div class="text-sm text-gray-500 dark:text-gray-400">
                Aperçu animé
              </div>
              <h3 class="font-semibold">Carte animée</h3>
            </div>
            <div>
              <button
                @click="toggleActive"
                class="px-3 py-1 rounded-md border transition"
                :class="
                  isActive
                    ? 'border-brand-600 text-brand-600'
                    : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300'
                "
              >
                {{ isActive ? "Active" : "Inactive" }}
              </button>
            </div>
          </div>

          <div
            class="h-40 rounded-lg flex items-center justify-center overflow-hidden relative"
          >
            <div
              class="w-32 h-32 rounded-full bg-gradient-to-br from-brand-300 to-accent-500 opacity-90 transform transition-all"
              :class="
                isActive
                  ? 'scale-110 blur-sm motion-safe:animate-float'
                  : 'scale-100 grayscale'
              "
            ></div>
          </div>

          <div class="mt-4 text-sm text-gray-600 dark:text-gray-300">
            Exemple simple d'animation liée à un état.
          </div>
        </div>

        <div class="card p-6 md:col-span-2">
          <h4 class="font-semibold mb-2">Snippet : fonction debounce</h4>
          <pre
            class="bg-gray-100 dark:bg-gray-900 p-4 rounded text-sm overflow-auto"
          ><code>function debounce(fn, delay = 200) {
  let t
  return (...args) => {
    clearTimeout(t)
    t = setTimeout(() => fn(...args), delay)
  }
}</code></pre>
          <p class="text-xs text-gray-500 dark:text-gray-400 mt-2">
            Exemple à réutiliser.
          </p>
        </div>
      </div>

      <nav class="mt-8 flex items-center justify-between">
        <router-link to="/" class="text-sm text-indigo-600 hover:underline"
          >← Retour à l'accueil</router-link
        >
        <a href="/#projects" class="text-sm text-gray-600 dark:text-gray-300"
          >Voir les projets sur la page d'accueil</a
        >
      </nav>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";
const count = ref(0);
const isActive = ref(false);
function increment() {
  count.value++;
}
function decrement() {
  count.value--;
}
function reset() {
  count.value = 0;
}
function toggleActive() {
  isActive.value = !isActive.value;
}
</script>
