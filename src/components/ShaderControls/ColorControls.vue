<script setup lang="ts">
import { computed } from 'vue'
import { useShadersStore } from '@/stores/shaders'
import ShaderInput from './ShaderInput.vue'
import UiCollapsible from '../ui/collapsible/UiCollapsible.vue'
import UiSwitch from '../ui/switch/UiSwitch.vue'
import UiIcon from '../ui/icon/UiIcon.vue'

const shaders = useShadersStore()

const timeUpdateHue = computed({
  get: () => !!shaders.getUniform('uTimeUpdateHue'),
  set: (value: boolean) => shaders.setUniform('uTimeUpdateHue', +value),
})
</script>

<template>
  <UiCollapsible title="Color Controls">
    <template #title>
      <h3 class="flex items-center gap-2">
        <UiIcon name="color" class="text-primary-strong" />
        Color Controls
      </h3>
    </template>
    <div class="flex flex-col gap-6 p-2">
      <UiSwitch
        id="time-update-hue"
        v-model="timeUpdateHue"
        color="secondary"
        label="Update hue over time"
        label-position="after"
      />

      <ShaderInput
        v-for="control in shaders.controls.color"
        :key="control.label"
        :control
      />
    </div>
  </UiCollapsible>
</template>
