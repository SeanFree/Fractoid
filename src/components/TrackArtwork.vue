<script setup lang="ts">
import { ref, watch } from 'vue'

import UiIcon from './ui/icon/UiIcon.vue'

const { src } = defineProps<{
  alt: string
  src?: string
}>()

const isLoaded = ref(false)
const hasError = ref(false)

watch(
  () => src,
  () => {
    isLoaded.value = false
    hasError.value = false
  },
)
</script>

<template>
  <span
    class="relative flex shrink-0 items-center justify-center overflow-hidden
      rounded-md bg-neutral-soft"
  >
    <UiIcon v-if="!src || hasError" class="size-1/2" name="missingArtwork" />

    <template v-else>
      <UiIcon
        v-if="!isLoaded"
        class="size-1/2 motion-safe:animate-spin"
        name="loading"
      />

      <img
        :alt
        class="absolute inset-0 size-full object-cover transition-opacity
          duration-150"
        :class="isLoaded ? 'opacity-100' : 'opacity-0'"
        :src
        @error="hasError = true"
        @load="isLoaded = true"
      />
    </template>
  </span>
</template>
