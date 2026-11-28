<script lang="ts" setup>
// import { computed } from 'vue'
// import {
//   QExpansionItem,
//   QIcon,
//   QItem,
//   QItemSection,
//   QList,
//   QToggle,
// } from 'quasar'
// import type { ShaderControl } from '@/types'
// import { AUDIO_CHANNELS } from '@/consts'
// import { useShadersStore } from '@/stores/shaders'
// import ShaderInput from './ShaderInput.vue'

// const shaders = useShadersStore()

// const timeUpdateC = computed(
//   () => !!shaders.getUniform('uTimeUpdateC') || false
// )

// const controls: ShaderControl[] = [
//   {
//     uniformName: 'uPower',
//     label: 'Power',
//     min: 2,
//     max: 4,
//     step: 1,
//     disableAttach: true,
//   },
//   {
//     uniformName: 'uC[0]',
//     label: 'C Base X',
//     max: 1.5,
//     min: -1.5,
//     step: 0.001,
//   },
//   {
//     uniformName: 'uC[1]',
//     label: 'C Base Y',
//     max: 1.5,
//     min: -1.5,
//     step: 0.001,
//   },
//   {
//     uniformName: 'uCRotateRange',
//     attachChannel: AUDIO_CHANNELS.HIGH_MID,
//     label: 'C Rotate Range',
//     max: 2,
//     min: 0,
//     step: 0.001,
//   },
//   {
//     uniformName: 'uZMax',
//     attachChannel: AUDIO_CHANNELS.BRILLIANCE,
//     label: 'Z Max',
//     max: 2,
//     min: 1,
//     step: 0.01,
//   },
// ]

// const onTimeUpdateCChange = (value: boolean) => {
//   shaders.setUniform('uTimeUpdateC', +value)
// }
</script>

<template>
  <div />
  <!-- <QExpansionItem tag="section">
    <template #header>
      <QItemSection avatar>
        <QIcon color="secondary" name="waves" />
      </QItemSection>

      <QItemSection> Fractal Controls </QItemSection>
    </template>

    <QList class="q-mt-xs q-py-md" dense tag="fieldset">
      <QItem class="q-mb-md">
        <QItemSection>
          <QToggle
            color="secondary"
            label="Time Update C"
            v-model="timeUpdateC"
            @update:modelValue="onTimeUpdateCChange"
          />
        </QItemSection>
      </QItem>

      <QItem v-for="control in controls" :key="control.uniformName">
        <ShaderInput
          :label="control.label"
          :attachChannel="control.attachChannel"
          :uniformName="control.uniformName"
          :min="control.min"
          :max="control.max"
          :step="control.step"
          :disableAttach="control.disableAttach"
        />
      </QItem>
    </QList>
  </QExpansionItem> -->
</template>
