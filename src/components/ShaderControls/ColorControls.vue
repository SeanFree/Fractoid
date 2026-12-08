<script setup lang="ts">
import { useShadersStore } from '@/stores/shaders'
import ShaderInput from './ShaderInput.vue'
import UiCollapsible from '@/components/ui/collapsible/UiCollapsible.vue'
import UiIcon from '@/components/ui/icon/UiIcon.vue'

const shaders = useShadersStore()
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
      <ShaderInput
        v-for="control in shaders.controls.color"
        :key="control.label"
        :control
      />
    </div>
  </UiCollapsible>
</template>
