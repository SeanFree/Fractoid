<script setup lang="ts">
import { computed } from 'vue'

import type { ShaderControlSwitch } from '@/types/shaders.ts'

import UiSwitch from '@/components/ui/switch/UiSwitch.vue'
import { useShadersStore } from '@/stores/shaders'

const { control } = defineProps<{
  control: ShaderControlSwitch
  id: string
}>()

const shaders = useShadersStore()

const value = computed({
  get: () => Boolean(shaders.getUniform(control.uniformName)),
  set: (next: boolean) => shaders.setUniform(control.uniformName, Number(next)),
})
</script>

<template>
  <UiSwitch
    :id
    v-model="value"
    color="secondary"
    :label="control.label"
    label-position="after"
  />
</template>
