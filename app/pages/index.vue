<template>
  <main>
    <SearchForm v-model="query" />
    <ImageList :images="filteredImages" />

    <footer class="text-gray-600 mt-12 text-sm text-right">
      Curated by
      <a
        href="https://kenton.glass"
        target="_blank"
        rel="noopener"
      >
        Kenton Glass
      </a>
    </footer>
  </main>
</template>

<script setup lang="ts">
import fuzzy from 'fuzzy';

const { data } = await useAsyncData('images', () =>
  queryCollection('images').first(),
);

const query = ref('');
const images = computed(() => data.value?.images ?? []);
const filteredImages = computed(() =>
  query.value
    ? fuzzy.filter(query.value, images.value).map(result => result.string)
    : images.value,
);

useHead({
  title: 'Rage Kage, a collection of animated gifs',
});
</script>
