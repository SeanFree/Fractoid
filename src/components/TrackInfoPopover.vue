<script setup lang="ts">
import { computed } from 'vue'
import TrackArtwork from './TrackArtwork.vue'
import UiPopover from './ui/popover/UiPopover.vue'

import type { AudioTrack } from '@/audio'

const { track } = defineProps<{
  track: AudioTrack
}>()

const title = computed(() => track.metadata?.title ?? 'Title Unknown')
const artist = computed(() => track.metadata?.artist ?? 'Artist Unknown')
</script>

<template>
  <UiPopover
    class="h-60 w-120 max-w-(--reka-popover-content-available-width) overflow-hidden"
    glass
    side="right"
    align="start"
    :side-offset="12"
    :collision-padding="12"
  >
    <template #trigger>
      <button
        :aria-label="`${title} track info`"
        class="shrink-0 cursor-pointer rounded-md focus-visible:focus-ring"
        type="button"
      >
        <TrackArtwork class="size-10" :src="track.metadata?.artwork" alt="" />
      </button>
    </template>

    <div
      v-if="track.metadata?.artwork"
      class="absolute inset-y-0 right-0 aspect-square mask-l-from-0% opacity-65"
    >
      <TrackArtwork class="size-full" :src="track.metadata.artwork" alt="" />
    </div>

    <div class="relative flex h-full flex-col gap-2 p-2">
      <h2 class="truncate text-3xl">{{ title }}</h2>
      <p class="truncate text-xl">{{ artist }}</p>
      <p v-if="track.metadata?.album" class="truncate mt-auto text-sm">
        {{ track.metadata.album }} - {{ track.metadata.year }}
      </p>
    </div>
  </UiPopover>
</template>
