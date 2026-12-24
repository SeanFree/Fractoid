<script setup lang="ts">
import { computed } from 'vue'

import type { AudioTrack } from '@/audio'

import TrackArtwork from './TrackArtwork.vue'
import UiPopover from './ui/popover/UiPopover.vue'

const { track } = defineProps<{
  track: AudioTrack
}>()

const title = computed(() => track.metadata?.title ?? 'Title Unknown')
const artist = computed(() => track.metadata?.artist ?? 'Artist Unknown')
</script>

<template>
  <UiPopover
    align="start"
    class="h-60 w-120 max-w-(--reka-popover-content-available-width)
      overflow-hidden"
    :collision-padding="12"
    glass
    side="right"
    :side-offset="12"
  >
    <template #trigger>
      <button
        :aria-label="`${title} track info`"
        class="shrink-0 cursor-pointer rounded-md focus-visible:focus-ring"
        type="button"
      >
        <TrackArtwork alt="" class="size-10" :src="track.metadata?.artwork" />
      </button>
    </template>

    <div
      v-if="track.metadata?.artwork"
      class="absolute inset-y-0 right-0 aspect-square mask-l-from-0% opacity-65"
    >
      <TrackArtwork alt="" class="size-full" :src="track.metadata.artwork" />
    </div>

    <div class="relative flex h-full flex-col gap-2 p-2">
      <h2 class="truncate text-3xl">{{ title }}</h2>
      <p class="truncate text-xl">{{ artist }}</p>
      <p v-if="track.metadata?.album" class="mt-auto truncate text-sm">
        {{ track.metadata.album }} - {{ track.metadata.year }}
      </p>
    </div>
  </UiPopover>
</template>
