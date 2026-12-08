<script setup lang="ts">
import { computed } from 'vue'
import ShaderSliderInput from './ShaderSliderInput.vue'
import ShaderSwitchInput from './ShaderSwitchInput.vue'
import ShaderSelectInput from './ShaderSelectInput.vue'

import type { ShaderControl, ShaderControlSlider } from '@/types'

const { control } = defineProps<{
  control: ShaderControl
}>()

const id = computed(
  () => `${control.uniformName}-${(control as ShaderControlSlider).index ?? 0}`
)
</script>

<template>
  <ShaderSwitchInput v-if="control.type === 'switch'" :id :control />

  <ShaderSelectInput v-else-if="control.type === 'select'" :id :control />

  <div v-else-if="control.type === 'slider'" class="flex flex-col gap-1 grow">
    <label :for="id">
      {{ control.label }}
    </label>

    <ShaderSliderInput :id :control />
  </div>
</template>
