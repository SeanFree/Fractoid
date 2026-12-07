<script lang="ts" setup>
import { ref, onMounted, onBeforeUnmount, useTemplateRef } from 'vue'
import { useMutationObserver } from '@vueuse/core'
import { useShadersStore } from '@/stores/shaders'
import { useAudioStore } from '@/stores/audio'
import {
  RENDER_HOOK_TYPES,
  VIEW_ZOOM_MAX,
  VIEW_ZOOM_MIN,
  WHEEL_ZOOM_SPEED,
} from '@/consts'
import { EXP, HYPOT, clamp, norm } from '@/utils'
import fragSource from '@/shaders/julia.frag?raw'
import vertSource from '@/shaders/julia.vert?raw'

const shaders = useShadersStore()
const audio = useAudioStore()

const root = useTemplateRef<HTMLDivElement>('root')
const unsubscribeHandler = ref<() => void>()
const isDragging = ref(false)

const pointers = new Map<number, [number, number]>()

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

const toFractalSpace = (dx: number, dy: number): [number, number] => {
  const { uniforms } = shaders.program!
  const [, height] = uniforms['uResolution']!.value as [number, number]

  const zoom = uniforms['uZoom']!.value as number
  const zoomRange = uniforms['uZoomRange']!.value as number
  const viewZoom = uniforms['uViewZoom']!.value as number
  const scale =
    ((2 / height) * -(1.5 - (zoom + norm(zoomRange, zoom, 2)))) / viewZoom

  const [cos, sin] = uniforms['uSceneRotation']!.value as [number, number]
  const x = dx * scale
  const y = -dy * scale

  return [x * cos - y * sin, x * sin + y * cos]
}

const panBy = (dx: number, dy: number) => {
  const [x, y] = toFractalSpace(dx, dy)
  const [panX, panY] = shaders.getUniform('uPan') as [number, number]

  shaders.setUniform('uPan', [panX - x, panY - y])
}

const zoomAt = (clientX: number, clientY: number, factor: number) => {
  const viewZoom = shaders.getUniform('uViewZoom') as number
  const nextZoom = clamp(viewZoom * factor, VIEW_ZOOM_MIN, VIEW_ZOOM_MAX)

  const [width, height] = shaders.program!.uniforms['uResolution']!.value as [
    number,
    number,
  ]
  const [x, y] = toFractalSpace(clientX - width / 2, clientY - height / 2)
  const ratio = 1 - viewZoom / nextZoom
  const [panX, panY] = shaders.getUniform('uPan') as [number, number]

  shaders.setUniform('uPan', [panX + x * ratio, panY + y * ratio])
  shaders.setUniform('uViewZoom', nextZoom)
}

const getPinch = () => {
  const [[x1, y1], [x2, y2]] = [...pointers.values()] as [
    [number, number],
    [number, number],
  ]

  return {
    center: [(x1 + x2) / 2, (y1 + y2) / 2] as [number, number],
    distance: HYPOT(x2 - x1, y2 - y1),
  }
}

const handlePointerDown = (event: PointerEvent) => {
  if (event.button !== 0) return

  root.value!.setPointerCapture(event.pointerId)

  pointers.set(event.pointerId, [event.clientX, event.clientY])
  isDragging.value = true
}

const handlePointerMove = (event: PointerEvent) => {
  const last = pointers.get(event.pointerId)

  if (!last) return

  if (pointers.size === 1) {
    panBy(event.clientX - last[0], event.clientY - last[1])
    pointers.set(event.pointerId, [event.clientX, event.clientY])

    return
  }

  const before = getPinch()

  pointers.set(event.pointerId, [event.clientX, event.clientY])

  const after = getPinch()

  panBy(after.center[0] - before.center[0], after.center[1] - before.center[1])

  if (before.distance > 0) {
    zoomAt(after.center[0], after.center[1], after.distance / before.distance)
  }
}

const handlePointerUp = (event: PointerEvent) => {
  pointers.delete(event.pointerId)
  isDragging.value = pointers.size > 0
}

const handleWheel = (event: WheelEvent) => {
  const deltaY =
    event.deltaMode === WheelEvent.DOM_DELTA_LINE
      ? event.deltaY * 16
      : event.deltaY

  zoomAt(event.clientX, event.clientY, EXP(-deltaY * WHEEL_ZOOM_SPEED))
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
    @wheel.prevent="handleWheel"
  />
</template>
