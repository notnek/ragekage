<template>
  <ul v-if="images.length">
    <SingleImage
      v-for="image in images"
      :key="image"
      :image="image"
    />
  </ul>
  <p
    v-else
    class="italic"
  >
    No images match your search. Try something else!
  </p>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ images?: string[] }>(), {
  images: () => [],
});
</script>
