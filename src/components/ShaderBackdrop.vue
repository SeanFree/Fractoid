<script lang="ts" setup>
import { ref, onMounted, onBeforeUnmount, useTemplateRef } from 'vue'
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

onMounted(() => {
  shaders.create(fragSource, vertSource, root.value!)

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
