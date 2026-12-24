<script setup lang="ts">
import { useDropZone } from '@vueuse/core'

import { useAudioStore } from '@/stores/audio'

import UiIcon from './ui/icon/UiIcon.vue'

const audio = useAudioStore()

const { isOverDropZone } = useDropZone(document, {
  checkValidity: (items) =>
    Array.from(items).every(({ kind }) => kind === 'file'),
  onDrop: (files) => {
    if (files?.length) audio.addAll(files)
  },
  preventDefaultForUnhandled: true,
})
</script>

<template>
  <Transition
    enter-active-class="motion-safe:animate-fade-in"
    leave-active-class="motion-safe:animate-fade-out"
  >
    <div
      v-if="isOverDropZone"
      class="pointer-events-none fixed inset-0 z-60 flex items-center
        justify-center bg-neutral-softest/60 p-8 backdrop-blur-lg"
    >
      <div
        class="flex flex-col items-center gap-4 rounded-md border-2
          border-dashed border-primary-strong p-12 text-xl"
      >
        <UiIcon class="size-16 text-primary-strong" name="addFile" />

        <p>Drop audio files to add them to the playlist</p>
      </div>
    </div>
  </Transition>
</template>
