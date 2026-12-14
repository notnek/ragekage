<template>
  <header class="mb-16">
    <component
      :is="useH1 ? 'h1' : 'div'"
      :class="useH1 ? undefined : 'text-lg leading-tight mb-2 md:text-xl font-bold'"
    >
      <NuxtLink
        class="text-gray-900 dark:text-gray-100 hover:no-underline"
        to="/"
      >
        Rage Kage<span class="font-normal">, a collection of animated gifs</span>
      </NuxtLink>
    </component>
  </header>
</template>

<script setup lang="ts">
const route = useRoute();
const useH1 = computed(() => route.path === '/');
</script>
