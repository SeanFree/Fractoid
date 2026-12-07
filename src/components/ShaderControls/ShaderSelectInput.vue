<script setup lang="ts">
import { computed } from 'vue'
import { useShadersStore } from '@/stores/shaders.ts'
import UiSelect from '@/components/ui/select/UiSelect.vue'

import type { AppUniformName, ShaderControlSelect } from '@/types/shaders.ts'

const { control } = defineProps<{
  id: string
  control: ShaderControlSelect
}>()

const shaders = useShadersStore()

const shading = computed({
  get: () => shaders.getUniform(control.uniformName) as number,
  set: (value: number) => {
    shaders.setUniform(control.uniformName, value)

    if (control.optionUniforms) {
      for (const uniformName in control.optionUniforms[value]) {
        shaders.setUniform(
          uniformName as AppUniformName,
          control.optionUniforms[value][uniformName as AppUniformName]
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
      v-model="shading"
      :aria-label="control.label"
      class="w-full"
      :options="control.options"
    />
  </label>
</template>
