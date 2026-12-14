<template>
  <form
    class="mb-6"
    @submit.prevent
  >
    <input
      v-model="query"
      class="focus:outline-none px-4 py-3 placeholder-gray-700 text-gray-900 w-full dark:bg-gray-800 dark:placeholder-gray-500 dark:text-gray-300 border border-solid border-gray-400 dark:border-transparent focus:border-gray-800 dark:focus:border-gray-500"
      placeholder="Type to find a gif..."
      type="search"
    >
  </form>
</template>

<script setup lang="ts">
const query = defineModel<string>({ default: '' });
</script>
