<script lang="ts" setup>
import { ref, useTemplateRef } from 'vue'

import { useAudioStore } from '@/stores/audio.ts'

import AppLogo from './AppLogo.vue'
import UiBadge from './ui/badge/UiBadge.vue'
import UiButton from './ui/button/UiButton.vue'
import UiDialog from './ui/dialog/UiDialog.vue'
import UiIcon from './ui/icon/UiIcon.vue'
import UiTooltip from './ui/tooltip/UiTooltip.vue'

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
    v-model:open="open"
    glass
    :persistent="!userAcknowledged"
    @close-auto-focus="skipFirstFocusReturn"
    @open-auto-focus="focusStartButton"
  >
    <template #trigger>
      <UiTooltip content="App Info">
        <UiButton
          aria-label="App Info"
          class="p-2!"
          color="primary"
          rounded
          variant="ghost"
        >
          <AppLogo class="size-8" />
        </UiButton>
      </UiTooltip>
    </template>

    <template #title>
      <span
        class="flex items-center gap-2 text-5xl text-primary-strong md:text-6xl"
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
        class="align-center flex gap-4 rounded-md border border-warning
          bg-warning-soft p-4 text-sm text-warning-stronger"
      >
        <UiIcon class="text-warning-strong" name="warning" size="lg" />

        <span>
          This application may potentially trigger seizures for people with
          photosensitive epilepsy. User discretion is advised
        </span>
      </p>

      <section>
        <h3>Built with</h3>
        <p
          class="flex flex-wrap items-center gap-2 rounded-md border
            border-primary p-4"
        >
          <UiBadge v-for="item in stack" :key="item">{{ item }}</UiBadge>
        </p>
      </section>

      <p class="flex flex-wrap items-center justify-center gap-1 text-sm">
        <span class="whitespace-nowrap">Pre-loaded songs from</span>
        <UiButton
          class="whitespace-nowrap"
          color="info"
          href="https://studio.youtube.com/"
          rel="noopener noreferrer"
          rounded
          size="sm"
          start-icon="externalLink"
          target="_blank"
          variant="link"
        >
          YouTube Audio Library
        </UiButton>
      </p>
    </div>

    <template #footer>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <UiTooltip content="View on GitHub" side="top">
            <UiButton
              aria-label="View on GitHub"
              href="https://github.com/SeanFree/Fractoid"
              rel="noopener noreferrer"
              rounded
              start-icon="github"
              target="_blank"
              variant="ghost"
            />
          </UiTooltip>

          <UiTooltip content="Support me on Ko-fi" side="top">
            <UiButton
              aria-label="Support me on Ko-fi"
              href="https://ko-fi.com/seanfree"
              rel="noopener noreferrer"
              rounded
              start-icon="kofi"
              target="_blank"
              variant="ghost"
            />
          </UiTooltip>
        </div>

        <UiButton
          ref="startButton"
          :end-icon="userAcknowledged ? undefined : 'play'"
          rounded
          variant="outline"
          @click="handleClose"
        >
          {{ userAcknowledged ? 'Close' : 'Start' }}
        </UiButton>
      </div>
    </template>
  </UiDialog>
</template>
