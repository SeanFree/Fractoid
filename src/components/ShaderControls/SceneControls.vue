<script lang="ts" setup>
import { computed } from 'vue'
import { useShadersStore } from '@/stores/shaders'
import ShaderInput from './ShaderInput.vue'
import UiCollapsible from '../ui/collapsible/UiCollapsible.vue'
import UiSwitch from '../ui/switch/UiSwitch.vue'
import UiIcon from '../ui/icon/UiIcon.vue'

const shaders = useShadersStore()

const rotateScene = computed({
  get: () => !!shaders.getUniform('uRotateScene'),
  set: (value: boolean) => shaders.setUniform('uRotateScene', +value),
})

const smoothShading = computed({
  get: () => !!shaders.getUniform('uSmoothShading'),
  set: (value: boolean) => shaders.setUniform('uSmoothShading', +value),
})
</script>

<template>
  <UiCollapsible title="Scene Controls">
    <template #title>
      <h3 class="flex items-center gap-2">
        <UiIcon name="scene" class="text-primary-strong" />
        Scene Controls
      </h3>
    </template>

    <div class="flex flex-col gap-6 p-2">
      <UiSwitch id="rotate-scene" v-model="rotateScene" label="Rotate scene" />

      <UiSwitch
        id="smooth-shading"
        v-model="smoothShading"
        label="Smooth shading"
      />

      <ShaderInput
        v-for="control in shaders.controls.scene"
        :key="control.label"
        :control
      />
    </div>
  </UiCollapsible>
</template>
