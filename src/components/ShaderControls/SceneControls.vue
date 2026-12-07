<script lang="ts" setup>
import { computed } from 'vue'
import { useShadersStore } from '@/stores/shaders'
import ShaderInput from './ShaderInput.vue'
import UiCollapsible from '../ui/collapsible/UiCollapsible.vue'
import UiSelect from '../ui/select/UiSelect.vue'
import UiSwitch from '../ui/switch/UiSwitch.vue'
import UiIcon from '../ui/icon/UiIcon.vue'

import type { UiSelectOption } from '@/types'

const shaders = useShadersStore()

const shadingOptions: UiSelectOption<number>[] = [
  { label: 'Bands', value: 0 },
  { label: 'Smooth', value: 1 },
  { label: 'Bubbles', value: 2 },
]

const rotateScene = computed({
  get: () => !!shaders.getUniform('uRotateScene'),
  set: (value: boolean) => shaders.setUniform('uRotateScene', +value),
})

const shading = computed({
  get: () => shaders.getUniform('uSmoothShading') as number,
  set: (value: number) => shaders.setUniform('uSmoothShading', value),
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
      <UiSwitch
        id="rotate-scene"
        v-model="rotateScene"
        color="secondary"
        label="Rotate scene"
        label-position="after"
      />

      <label>
        <span class="mb-1 block text-sm">Shading</span>
        <UiSelect
          v-model="shading"
          aria-label="Shading"
          class="w-full"
          :options="shadingOptions"
        />
      </label>

      <ShaderInput
        v-for="control in shaders.controls.scene"
        :key="control.label"
        :control
      />
    </div>
  </UiCollapsible>
</template>
