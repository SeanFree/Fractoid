<script lang="ts" setup>
import { computed } from 'vue'
import { useShadersStore } from '@/stores/shaders'
import { FRACTAL_TYPE_C, FRACTAL_TYPE_OPTIONS } from '@/consts/shader-controls'
import ShaderInput from './ShaderInput.vue'
import UiCollapsible from '../ui/collapsible/UiCollapsible.vue'
import UiSelect from '../ui/select/UiSelect.vue'
import UiSwitch from '../ui/switch/UiSwitch.vue'
import UiIcon from '../ui/icon/UiIcon.vue'

const shaders = useShadersStore()

const fractalType = computed({
  get: () => shaders.getUniform('uFractalType') as number,
  set: (value: number) => {
    const [x, y] = FRACTAL_TYPE_C[value]!

    shaders.setUniform('uFractalType', value)
    shaders.setUniform('uC', [x, y])
  },
})

const timeUpdateC = computed({
  get: () => !!shaders.getUniform('uTimeUpdateC'),
  set: (value: boolean) => shaders.setUniform('uTimeUpdateC', +value),
})

const orbitTrap = computed({
  get: () => !!shaders.getUniform('uOrbitTrap'),
  set: (value: boolean) => shaders.setUniform('uOrbitTrap', +value),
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
      <label>
        <span class="mb-1 block text-sm">Type</span>
        <UiSelect
          v-model="fractalType"
          aria-label="Fractal type"
          class="w-full"
          :options="FRACTAL_TYPE_OPTIONS"
        />
      </label>

      <UiSwitch
        id="time-update-c"
        v-model="timeUpdateC"
        color="secondary"
        label="Time update C"
        label-position="after"
      />

      <UiSwitch
        id="orbit-trap"
        v-model="orbitTrap"
        color="secondary"
        label="Orbit trap"
        label-position="after"
      />

      <ShaderInput
        v-if="orbitTrap"
        :control="{
          uniformName: 'uTrapScale',
          label: 'Trap Scale',
          max: 50,
          min: 1,
          range: 50,
          step: 0.1,
        }"
      />

      <ShaderInput
        v-for="control in shaders.controls.fractal"
        :key="control.label"
        :control
      />
    </div>
  </UiCollapsible>
</template>
