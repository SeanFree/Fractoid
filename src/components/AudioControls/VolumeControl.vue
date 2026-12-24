<script setup lang="ts">
import { computed, ref } from 'vue'

import UiButton from '@/components/ui/button/UiButton.vue'
import UiSlider from '@/components/ui/slider/UiSlider.vue'
import { VOLUME_TYPES } from '@/consts'
import { useAudioStore } from '@/stores/audio'
import { CEIL } from '@/utils'

const audio = useAudioStore()

const previousVolume = ref(0)

const toggleMute = () => {
  if (audio.volume === 0) {
    audio.setVolume(previousVolume.value)
    previousVolume.value = 0
  } else {
    previousVolume.value = audio.volume
    audio.setVolume(0)
  }
}

const setVolume = (value: number | undefined) => {
  previousVolume.value = 0

  audio.setVolume(value ?? 0)
}

const volumeIcon = computed(
  () => VOLUME_TYPES[CEIL(audio.volume * (VOLUME_TYPES.length - 1)) | 0],
)
</script>

<template>
  <div class="flex items-center gap-2">
    <UiButton
      :aria-label="audio.volume === 0 ? 'Unmute' : 'Mute'"
      :class="{ 'text-primary-strong': audio.volume > 0 }"
      data-keep-popovers
      rounded
      :start-icon="volumeIcon"
      variant="ghost"
      @click="toggleMute"
    />
    <UiSlider
      id="volume-slider"
      allow-scroll
      aria-label="Volume"
      data-keep-popovers
      :max="1"
      :min="0"
      :model-value="audio.volume"
      show-thumb-label
      :step="0.05"
      @update:model-value="setVolume($event)"
    >
      <template #thumbLabel="{ value }">
        {{ Math.round((value ?? 0) * 100) }}
      </template>
    </UiSlider>
  </div>
</template>
