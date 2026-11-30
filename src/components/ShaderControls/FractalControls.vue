<script lang="ts" setup>
import { computed } from 'vue'
import { useShadersStore } from '@/stores/shaders'
import ShaderInput from './ShaderInput.vue'
import UiCollapsible from '../ui/collapsible/UiCollapsible.vue'
import UiSwitch from '../ui/switch/UiSwitch.vue'
import UiIcon from '../ui/icon/UiIcon.vue'

const shaders = useShadersStore()

const timeUpdateC = computed({
  get: () => !!shaders.getUniform('uTimeUpdateC'),
  set: (value: boolean) => shaders.setUniform('uTimeUpdateC', +value),
})
</script>

<template>
  <UiCollapsible title="Fractal Controls">
    <template #title>
      <h3 class="flex items-center gap-2">
        <UiIcon name="fractal" class="text-primary-strong" />
        Fractal Controls
      </h3>
    </template>

    <div class="flex flex-col gap-6 p-2">
      <UiSwitch
        id="time-update-c"
        v-model="timeUpdateC"
        label="Time Update C"
      />

      <ShaderInput
        v-for="control in shaders.controls.fractal"
        :key="control.label"
        :control
      />
    </div>
  </UiCollapsible>
</template>
