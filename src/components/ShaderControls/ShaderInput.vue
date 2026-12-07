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
  <div class="flex flex-col gap-2">
    <ShaderSwitchInput v-if="control.type === 'switch'" :id :control />

    <ShaderSelectInput v-if="control.type === 'select'" :id :control />

    <template v-else-if="control.type === 'slider'">
      <label :for="id">
        {{ control.label }}
      </label>

      <ShaderSliderInput :id :control />
    </template>
  </div>
</template>
