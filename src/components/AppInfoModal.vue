<script lang="ts" setup>
import { ref, useTemplateRef } from 'vue'
import { useAudioStore } from '@/stores/audio.ts'

import AppLogo from './AppLogo.vue'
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
const startButton = useTemplateRef('startButton')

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
      <UiTooltip content="App Info">
        <UiButton
          aria-label="App Info"
          class="p-2!"
          color="primary"
          variant="ghost"
          rounded
        >
          <AppLogo class="size-8" />
        </UiButton>
      </UiTooltip>
    </template>

    <template #title>
      <span
        class="flex items-center gap-2 text-primary-strong text-5xl md:text-6xl"
      >
        <AppLogo class="size-16 md:size-20" />
        Fractoid
      </span>
    </template>

    <div class="flex flex-col gap-5">
      <p>
        A music visualizer that brings a Julia set fractal to life, shaped in
        real time by the sound of each track.
      </p>

      <p
        class="flex align-center gap-4 border p-4 border-warning bg-warning-soft rounded-md text-warning-stronger text-sm"
      >
        <UiIcon name="warning" class="text-warning-strong" size="lg" />

        <span>
          This application may potentially trigger seizures for people with
          photosensitive epilepsy. User discretion is advised
        </span>
      </p>

      <section>
        <h3>Built with</h3>
        <p
          class="flex items-center p-4 gap-2 border border-primary rounded-md flex-wrap"
        >
          <UiBadge v-for="item in stack" :key="item">{{ item }}</UiBadge>
        </p>
      </section>

      <p class="flex flex-wrap items-center gap-1 text-sm justify-center">
        <span class="whitespace-nowrap">Pre-loaded songs from</span>
        <UiButton
          href="https://studio.youtube.com/"
          rel="noopener noreferrer"
          class="whitespace-nowrap"
          color="info"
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
      <div class="flex flex-wrap items-center gap-2 justify-between">
        <div class="flex items-center gap-2">
          <UiTooltip content="View on GitHub" side="top">
            <UiButton
              aria-label="View on GitHub"
              href="https://github.com/SeanFree/Fractoid"
              start-icon="github"
              variant="ghost"
              rounded
              target="_blank"
              rel="noopener noreferrer"
            />
          </UiTooltip>

          <UiTooltip content="Support me on Ko-fi" side="top">
            <UiButton
              aria-label="Support me on Ko-fi"
              href="https://ko-fi.com/seanfree"
              start-icon="kofi"
              variant="ghost"
              rounded
              target="_blank"
              rel="noopener noreferrer"
            />
          </UiTooltip>
        </div>

        <UiButton
          ref="startButton"
          :end-icon="userAcknowledged ? undefined : 'play'"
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
