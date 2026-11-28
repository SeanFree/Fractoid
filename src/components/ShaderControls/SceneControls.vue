<script lang="ts" setup>
// import { computed } from 'vue'
// import {
//   QExpansionItem,
//   QIcon,
//   QItem,
//   QItemSection,
//   QList,
//   QOptionGroup,
// } from 'quasar'
// import { useShadersStore } from '@/stores/shaders'
// import { AUDIO_CHANNELS } from '@/consts'
// import ShaderInput from './ShaderInput.vue'

// const shaders = useShadersStore()

// const sceneModel = computed(() => {
//   const selected = []

//   const uRotateScene = !!shaders.getUniform('uRotateScene') || false
//   const uSmoothShading = !!shaders.getUniform('uSmoothShading') || false

//   if (uRotateScene) selected.push('uRotateScene')
//   if (uSmoothShading) selected.push('uSmoothShading')

//   return selected
// })

// const sceneOptions = [
//   {
//     label: 'Rotate Scene',
//     value: 'uRotateScene',
//   },
//   {
//     label: 'Smooth Shading',
//     value: 'uSmoothShading',
//   },
// ]

// const onSceneOptionsChange = (selected: string[]) => {
//   for (const option of sceneOptions) {
//     shaders.setUniform(option.value, +selected.includes(option.value))
//   }
// }
</script>

<template>
  <div />
  <!-- <QExpansionItem tag="section">
    <template #header>
      <QItemSection avatar>
        <QIcon color="secondary" name="movie_edit" />
      </QItemSection>

      <QItemSection> Scene Controls </QItemSection>
    </template>

    <QList class="q-py-md" dense tag="fieldset">
      <QItem class="q-mb-md">
        <QItemSection>
          <QOptionGroup
            color="secondary"
            horizontal
            :options="sceneOptions"
            type="toggle"
            v-model="sceneModel"
            @update:modelValue="onSceneOptionsChange"
          />
        </QItemSection>
      </QItem>

      <QItem>
        <ShaderInput
          :attachChannel="AUDIO_CHANNELS.BRILLIANCE"
          label="Scale Base"
          uniformName="uScaleBase"
        />
      </QItem>

      <QItem>
        <ShaderInput
          :attachChannel="AUDIO_CHANNELS.BASS"
          label="Scale Range"
          uniformName="uScaleRange"
        />
      </QItem>

      <QItem>
        <ShaderInput
          :attachChannel="AUDIO_CHANNELS.PRESENCE"
          label="Glow Intensity"
          uniformName="uGlowIntensity"
        />
      </QItem>
    </QList>
  </QExpansionItem> -->
</template>
