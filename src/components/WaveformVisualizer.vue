<script lang="ts" setup>
import { useAudioStore } from '@/stores/audio'
import { onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'
import WaveformWorker from '@/workers/WaveformVisualizer.worker?worker'
import { useWebWorker } from '@vueuse/core'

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
  worker.post({ type: 'start' })

  postTimeDomainUpdates()
})

onBeforeUnmount(() => {
  cancelAnimationFrame(timeDomainFrame)
  worker.terminate()
})
</script>

<template>
  <canvas ref="canvas" />
</template>
