<template>
  <li class="group lowercase">
    <a
      :href="`/${image}`"
      rel="noopener"
      target="_blank"
      v-text="image"
    />
    <button
      v-if="canCopy"
      class="hidden group-hover:inline-block ml-2 text-gray-500 hover:underline lowercase text-sm"
      title="Click to copy image URL"
      @click="copy"
      v-text="copied ? 'Copied!' : 'Copy URL'"
    />
  </li>
</template>

<script setup lang="ts">
const props = defineProps<{ image: string }>();

const canCopy = ref(false);
const copied = ref(false);

onMounted(() => {
  canCopy.value = !!navigator.clipboard;
});

async function copy() {
  await navigator.clipboard.writeText(new URL(`/${props.image}`, window.location.origin).href);
  copied.value = true;

  setTimeout(() => {
    copied.value = false;
  }, 1000);
}
</script>
