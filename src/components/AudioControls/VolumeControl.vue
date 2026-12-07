<script setup lang="ts">
import { computed, ref } from 'vue'
import { useAudioStore } from '@/stores/audio'
import { VOLUME_TYPES } from '@/consts'
import { CEIL } from '@/utils'
import UiButton from '@/components/ui/button/UiButton.vue'
import UiSlider from '@/components/ui/slider/UiSlider.vue'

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
  () => VOLUME_TYPES[CEIL(audio.volume * (VOLUME_TYPES.length - 1)) | 0]
)
</script>

<template>
  <div class="flex items-center gap-2">
    <UiButton
      :aria-label="audio.volume === 0 ? 'Unmute' : 'Mute'"
      :class="{ 'text-primary-strong': audio.volume > 0 }"
      data-keep-popovers
      variant="ghost"
      rounded
      :start-icon="volumeIcon"
      @click="toggleMute"
    />
    <UiSlider
      aria-label="Volume"
      data-keep-popovers
      id="volume-slider"
      allow-scroll
      :min="0"
      :max="1"
      :step="0.05"
      :model-value="audio.volume"
      show-thumb-label
      @update:model-value="setVolume($event)"
    >
      <template #thumbLabel="{ value }">
        {{ Math.round((value ?? 0) * 100) }}
      </template>
    </UiSlider>
  </div>
</template>
