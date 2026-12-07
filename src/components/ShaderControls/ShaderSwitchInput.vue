<script setup lang="ts">
import { computed } from 'vue'
import { useShadersStore } from '@/stores/shaders'
import UiSwitch from '@/components/ui/switch/UiSwitch.vue'

import type { ShaderControlSwitch } from '@/types/shaders.ts'

const { control } = defineProps<{
  id: string
  control: ShaderControlSwitch
}>()

const shaders = useShadersStore()

const value = computed({
  get: () => Boolean(shaders.getUniform(control.uniformName)),
  set: (value: boolean) =>
    shaders.setUniform(control.uniformName, Number(value)),
})
</script>

<script setup lang="ts"></script>

<template>
  <UiSwitch
    v-model="value"
    :id
    color="secondary"
    :label="control.label"
    label-position="after"
  />
</template>
