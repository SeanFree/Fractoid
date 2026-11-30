<script lang="ts" setup>
import { ref, onMounted, onBeforeUnmount, useTemplateRef } from 'vue'
import { useMutationObserver } from '@vueuse/core'
import { useShadersStore } from '@/stores/shaders'
import { useAudioStore } from '@/stores/audio'
import { RENDER_HOOK_TYPES } from '@/consts'
import fragSource from '@/shaders/julia.frag?raw'
import vertSource from '@/shaders/julia.vert?raw'

const shaders = useShadersStore()
const audio = useAudioStore()

const root = useTemplateRef<HTMLDivElement>('root')
const unsubscribeHandler = ref<() => void>()

const beforeRender = () => {
  audio.updateAnalyser()
  shaders.updateControls(audio.getChannelValue)
}

const updateBaseColor = () => {
  const ctx = new OffscreenCanvas(1, 1).getContext('2d')!

  ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue(
    '--theme-color-app-bg'
  )
  ctx.fillRect(0, 0, 1, 1)

  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data

  shaders.setUniform('uBaseColor', [r! / 255, g! / 255, b! / 255])
}

useMutationObserver(document.documentElement, updateBaseColor, {
  attributeFilter: ['data-theme'],
})

onMounted(() => {
  shaders.create(fragSource, vertSource, root.value!)

  updateBaseColor()

  unsubscribeHandler.value = shaders.program?.on(
    RENDER_HOOK_TYPES.beforeRender,
    beforeRender
  )
})

onBeforeUnmount(() => {
  unsubscribeHandler.value?.()
  shaders.destroy()
  audio.disconnect()
})
</script>

<template>
  <div class="size-screen fixed inset-0" ref="root" />
</template>
