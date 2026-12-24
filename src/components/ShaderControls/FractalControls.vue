<script lang="ts" setup>
import UiCollapsible from '@/components/ui/collapsible/UiCollapsible.vue'
import UiIcon from '@/components/ui/icon/UiIcon.vue'
import { useShadersStore } from '@/stores/shaders'

import ShaderInput from './ShaderInput.vue'

const shaders = useShadersStore()
</script>

<template>
  <UiCollapsible title="Fractal Controls">
    <template #title>
      <h3 class="flex items-center gap-2">
        <UiIcon class="text-primary-strong" name="fractal" />
        Fractal Controls
      </h3>
    </template>

    <div class="flex flex-col gap-6 p-2">
      <ShaderInput
        v-for="control in shaders.controls.fractal"
        :key="control.label"
        :control
      />
    </div>
  </UiCollapsible>
</template>
