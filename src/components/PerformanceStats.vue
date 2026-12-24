<script setup lang="ts">
import { onBeforeMount, onBeforeUnmount, ref } from 'vue'

import { useShadersStore } from '@/stores/shaders'

const shaders = useShadersStore()

const stop = ref<() => void>()

const fps = ref(0)
const renderTime = ref(0)

onBeforeMount(() => {
  let renderStart = 0
  let frameCount = 0
  let lastUpdate = 0

  const stopBeforeRender = shaders.on('beforeRender', () => {
    renderStart = performance.now()
  })

  const stopAfterRender = shaders.on('afterRender', () => {
    const now = performance.now()

    frameCount++

    if (now - lastUpdate >= 1000) {
      fps.value = frameCount
      renderTime.value = now - renderStart
      frameCount = 0
      lastUpdate = now
    }
  })

  stop.value = () => {
    stopBeforeRender()
    stopAfterRender()
  }
})

onBeforeUnmount(() => {
  stop.value?.()
})
</script>

<template>
  <div class="pointer-events-none text-sm text-primary-strong">
    {{ fps }} FPS | {{ renderTime.toFixed(2) }} ms
  </div>
</template>
