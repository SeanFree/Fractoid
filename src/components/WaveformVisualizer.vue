<script lang="ts" setup>
import { useMutationObserver, useWebWorker } from '@vueuse/core'
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'

import { useAudioStore } from '@/stores/audio'
import WaveformWorker from '@/workers/WaveformVisualizer.worker?worker'

const worker = useWebWorker(new WaveformWorker())
const canvas = useTemplateRef('canvas')
const audio = useAudioStore()

let timeDomainFrame = -1

const postTimeDomainUpdates = () => {
  timeDomainFrame = requestAnimationFrame(postTimeDomainUpdates)

  worker.post({
    payload: {
      values: audio.controller?.analyser.timeDomain || new Uint8Array(),
    },
    type: 'timedomainupdate',
  })
}

const postColor = () => {
  worker.post({
    payload: {
      color: getComputedStyle(canvas.value!).color,
    },
    type: 'colorupdate',
  })
}

useMutationObserver(document.documentElement, postColor, {
  attributeFilter: ['data-theme'],
})

onMounted(() => {
  const el = canvas.value!

  el.width = el.clientWidth
  el.height = el.clientHeight

  const offscreenCanvas = canvas.value!.transferControlToOffscreen()!

  worker.post(
    {
      payload: {
        canvas: offscreenCanvas,
      },
      type: 'create',
    },
    {
      transfer: [offscreenCanvas],
    },
  )
  postColor()
  worker.post({ type: 'start' })

  postTimeDomainUpdates()
})

onBeforeUnmount(() => {
  cancelAnimationFrame(timeDomainFrame)
  worker.terminate()
})
</script>

<template>
  <canvas ref="canvas" class="text-secondary-strong/50" />
</template>
