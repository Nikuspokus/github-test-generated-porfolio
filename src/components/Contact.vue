<template>
  <section id="contact" class="py-12">
    <h3 class="text-2xl font-bold mb-6">Contact</h3>

    <div class="max-w-2xl bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Utilisez ce formulaire pour me contacter. (Formulaire compatible Netlify
        Forms — si vous déployez sur Netlify, il fonctionnera sans backend.)
      </p>

      <form
        @submit.prevent="handleSubmit"
        name="contact"
        data-netlify="true"
        netlify-honeypot="bot-field"
      >
        <input type="hidden" name="form-name" value="contact" />
        <p class="hidden">
          <label
            >Si vous êtes humain, laissez ce champ vide:
            <input name="bot-field"
          /></label>
        </p>

        <div class="grid gap-4">
          <label class="flex flex-col">
            <span
              class="text-sm font-medium text-gray-700 dark:text-gray-200 mb-1"
              >Nom</span
            >
            <input
              v-model="form.name"
              name="name"
              required
              class="rounded-md border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 px-3 py-2"
            />
          </label>

          <label class="flex flex-col">
            <span
              class="text-sm font-medium text-gray-700 dark:text-gray-200 mb-1"
              >Email</span
            >
            <input
              v-model="form.email"
              name="email"
              type="email"
              required
              class="rounded-md border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 px-3 py-2"
            />
          </label>

          <label class="flex flex-col">
            <span
              class="text-sm font-medium text-gray-700 dark:text-gray-200 mb-1"
              >Message</span
            >
            <textarea
              v-model="form.message"
              name="message"
              rows="5"
              required
              class="rounded-md border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 px-3 py-2"
            ></textarea>
          </label>

          <div class="flex items-center justify-between">
            <div class="text-sm text-gray-600 dark:text-gray-300">
              <span v-if="status === 'idle'">Prêt à envoyer</span>
              <span v-else-if="status === 'sending'">Envoi...</span>
              <span v-else-if="status === 'success'" class="text-green-500"
                >Message envoyé. Merci !</span
              >
              <span v-else-if="status === 'error'" class="text-red-500"
                >Erreur lors de l'envoi.</span
              >
            </div>

            <button
              type="submit"
              :disabled="status === 'sending'"
              class="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 disabled:opacity-50"
            >
              Envoyer
            </button>
          </div>
        </div>
      </form>
    </div>
  </section>
</template>

<script>
import { reactive, ref } from "vue";

export default {
  name: "Contact",
  setup() {
    const form = reactive({
      name: "",
      email: "",
      message: "",
    });

    const status = ref("idle"); // idle | sending | success | error

    async function handleSubmit() {
      status.value = "sending";

      // Votre adresse email
      const TO_EMAIL = "nicolas.marquillier@gmail.com";

      const subject = `Nouveau message de ${form.name}`;
      const body = `Nom: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`;

      const mailtoLink = `mailto:${TO_EMAIL}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;

      try {
        window.location.href = mailtoLink;
        status.value = "success";

        // Réinitialiser le formulaire après 2 secondes
        setTimeout(() => {
          form.name = "";
          form.email = "";
          form.message = "";
          status.value = "idle";
        }, 2000);
      } catch (err) {
        status.value = "error";
      }
    }

    return { form, status, handleSubmit };
  },
};
</script>
