<script lang="ts" setup>
import { useAudioStore } from '@/stores/audio'
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'
import WaveformWorker from '@/workers/WaveformVisualizer.worker?worker'
import { useMutationObserver, useWebWorker } from '@vueuse/core'

const worker = useWebWorker(new WaveformWorker())
const canvas = useTemplateRef('canvas')
const audio = useAudioStore()

let timeDomainFrame = -1

const postTimeDomainUpdates = () => {
  timeDomainFrame = requestAnimationFrame(postTimeDomainUpdates)

  worker.post({
    type: 'timedomainupdate',
    payload: {
      values: audio.controller?.analyser.timeDomain || new Uint8Array(),
    },
  })
}

const postColor = () => {
  worker.post({
    type: 'colorupdate',
    payload: {
      color: getComputedStyle(canvas.value!).color,
    },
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
      type: 'create',
      payload: {
        canvas: offscreenCanvas,
      },
    },
    {
      transfer: [offscreenCanvas],
    }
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
