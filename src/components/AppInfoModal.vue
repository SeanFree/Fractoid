<script lang="ts" setup>
import { ref, useTemplateRef } from 'vue'
import { useAudioStore } from '@/stores/audio.ts'

import UiDialog from './ui/dialog/UiDialog.vue'
import UiTooltip from './ui/tooltip/UiTooltip.vue'
import UiBadge from './ui/badge/UiBadge.vue'
import UiButton from './ui/button/UiButton.vue'
import UiIcon from './ui/icon/UiIcon.vue'

defineEmits<{
  acknowledged: []
}>()

const audio = useAudioStore()

const userAcknowledged = ref(false)
const isFirstReturn = ref(true)
const open = ref(true)
const startButton = useTemplateRef<typeof UiButton>('startButton')

const stack = [
  'Vue',
  'TypeScript',
  'Reka UI',
  'Tailwind',
  'Web Audio API',
  'WebGL',
  'GLSL',
  'Cloudflare Workers',
]

const handleClose = () => {
  open.value = false

  if (userAcknowledged.value) return

  userAcknowledged.value = true

  audio.play()
}

const focusStartButton = (event: Event) => {
  event.preventDefault()

  startButton.value?.$el.focus()
}

const skipFirstFocusReturn = (event: Event) => {
  if (isFirstReturn.value) {
    event.preventDefault()
    isFirstReturn.value = false
  }
}
</script>

<template>
  <UiDialog
    glass
    :persistent="!userAcknowledged"
    v-model:open="open"
    @open-auto-focus="focusStartButton"
    @close-auto-focus="skipFirstFocusReturn"
  >
    <template #trigger>
      <UiTooltip>
        <UiButton
          aria-label="App Info"
          color="primary"
          variant="ghost"
          start-icon="info"
          rounded
        />

        <template #content>App Info</template>
      </UiTooltip>
    </template>

    <template #title>
      <span class="flex items-center gap-2 text-primary-strong text-5xl">
        <img class="size-14" src="/Fractoid-logo.svg" />
        Fractoid
      </span>
    </template>

    <div class="flex flex-col gap-5">
      <p>
        A music visualizer that brings a Julia set fractal to life, shaped in
        real time by the sound of each track.
      </p>

      <p
        class="flex align-center gap-4 border p-4 border-warning-soft bg-warning-softer rounded-md text-warning-stronger text-sm"
      >
        <UiIcon name="warning" color="warning" size="lg" />

        <span>
          This application may potentially trigger seizures for people with
          photosensitive epilepsy. User discretion is advised
        </span>
      </p>

      <section>
        <h3>Built with</h3>
        <p
          class="flex items-center p-4 gap-2 border border-primary-soft rounded-md flex-wrap"
        >
          <UiBadge v-for="item in stack" :key="item">{{ item }}</UiBadge>
        </p>
      </section>

      <p class="flex items-center gap-1 text-sm justify-center">
        Pre-loaded songs from
        <UiButton
          href="https://studio.youtube.com/"
          rel="noopener noreferrer"
          color="info"
          label="YouTube Audio Library"
          rounded
          target="_blank"
          variant="link"
          size="sm"
          start-icon="externalLink"
        >
          YouTube Audio Library
        </UiButton>
      </p>
    </div>

    <template #footer>
      <div class="flex items-center justify-between">
        <UiButton
          href="https://github.com/SeanFree/Fractoid"
          start-icon="github"
          label="View on GitHub"
          variant="outline"
          rounded
          target="_blank"
          rel="noopener noreferrer"
        >
          View on GitHub
        </UiButton>

        <UiButton
          ref="startButton"
          :end-icon="userAcknowledged ? undefined : 'play'"
          label="View on GitHub"
          variant="outline"
          rounded
          @click="handleClose"
        >
          {{ userAcknowledged ? 'Close' : 'Start' }}
        </UiButton>
      </div>
    </template>
  </UiDialog>
</template>
