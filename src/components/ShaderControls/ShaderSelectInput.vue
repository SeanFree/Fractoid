<script setup lang="ts">
import { computed } from 'vue'

import type { AppUniformName, ShaderControlSelect } from '@/types/shaders.ts'

import UiSelect from '@/components/ui/select/UiSelect.vue'
import { useShadersStore } from '@/stores/shaders.ts'

const { control } = defineProps<{
  control: ShaderControlSelect
  id: string
}>()

const shaders = useShadersStore()

const value = computed({
  get: () => shaders.getUniform(control.uniformName) as number,
  set: (next: number) => {
    shaders.setUniform(control.uniformName, next)

    if (control.optionUniforms) {
      for (const uniformName in control.optionUniforms[next]) {
        const optionUniformValue =
          control.optionUniforms[next][uniformName as AppUniformName]

        shaders.setUniform(
          uniformName as AppUniformName,
          Array.isArray(optionUniformValue)
            ? [...optionUniformValue]
            : optionUniformValue,
        )
      }
    }
  },
})
</script>

<template>
  <label>
    <span class="mb-1 block text-sm">{{ control.label }}</span>
    <UiSelect
      v-model="value"
      :aria-label="control.label"
      class="w-full"
      :options="control.options"
    />
  </label>
</template>
