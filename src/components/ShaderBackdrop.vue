<script lang="ts" setup>
import { ref, onMounted, onBeforeUnmount, useTemplateRef } from 'vue'
import { useMutationObserver } from '@vueuse/core'
import { useShadersStore } from '@/stores/shaders'
import { useAudioStore } from '@/stores/audio'
import { RENDER_HOOK_TYPES } from '@/consts'
import { norm } from '@/utils'
import fragSource from '@/shaders/julia.frag?raw'
import vertSource from '@/shaders/julia.vert?raw'

const shaders = useShadersStore()
const audio = useAudioStore()

const root = useTemplateRef<HTMLDivElement>('root')
const unsubscribeHandler = ref<() => void>()
const isDragging = ref(false)

let dragPointerId = -1
let lastPointer: [number, number] = [0, 0]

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

const getPanDelta = (dx: number, dy: number): [number, number] => {
  const { uniforms } = shaders.program!
  const [, height] = uniforms['uResolution']!.value as [number, number]

  const zoom = uniforms['uZoom']!.value as number
  const zoomRange = uniforms['uZoomRange']!.value as number
  const scale = (2 / height) * -(1.5 - (zoom + norm(zoomRange, zoom, 2)))

  const [cos, sin] = uniforms['uSceneRotation']!.value as [number, number]
  const x = dx * scale
  const y = -dy * scale

  return [x * cos - y * sin, x * sin + y * cos]
}

const handlePointerDown = (event: PointerEvent) => {
  if (isDragging.value || event.button !== 0) return

  root.value!.setPointerCapture(event.pointerId)

  dragPointerId = event.pointerId
  lastPointer = [event.clientX, event.clientY]
  isDragging.value = true
}

const handlePointerMove = (event: PointerEvent) => {
  if (!isDragging.value || event.pointerId !== dragPointerId) return

  const [dx, dy] = getPanDelta(
    event.clientX - lastPointer[0],
    event.clientY - lastPointer[1]
  )
  const [panX, panY] = shaders.getUniform('uPan') as [number, number]

  shaders.setUniform('uPan', [panX - dx, panY - dy])

  lastPointer = [event.clientX, event.clientY]
}

const handlePointerUp = (event: PointerEvent) => {
  if (event.pointerId !== dragPointerId) return

  dragPointerId = -1
  isDragging.value = false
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
})
</script>

<template>
  <div
    ref="root"
    class="size-screen fixed inset-0 touch-none"
    :class="isDragging ? 'cursor-grabbing' : 'cursor-grab'"
    @pointerdown="handlePointerDown"
    @pointermove="handlePointerMove"
    @pointerup="handlePointerUp"
    @pointercancel="handlePointerUp"
  />
</template>
