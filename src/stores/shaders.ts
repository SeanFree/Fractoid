import { computed, reactive, shallowRef, toRaw } from 'vue'
import { defineStore } from 'pinia'
import { APP_UNIFORMS, RENDER_HOOK_TYPES } from '@/consts'
import { ShaderProgram } from '@/shaders'

import type {
  AppUniformName,
  AudioChannelID,
  ShaderControl,
  ShaderControlSlider,
  ShaderProgramUniform,
  ShaderProgramUniforms,
} from '@/types'
import {
  COLOR_CONTROLS,
  FRACTAL_CONTROLS,
  SCENE_CONTROLS,
} from '@/consts/shader-controls'

type GetChannelValue = (id: AudioChannelID) => number

export const useShadersStore = defineStore('shaders', () => {
  const program = shallowRef<ShaderProgram>()

  const uniforms = reactive<ShaderProgramUniforms>(
    structuredClone(APP_UNIFORMS)
  )

  const controls = reactive({
    scene: SCENE_CONTROLS,
    color: COLOR_CONTROLS,
    fractal: FRACTAL_CONTROLS,
  })

  const allControls = Object.values(toRaw(controls)).flat()

  const getControlValue = (control: ShaderControl): number => {
    const value = uniforms[control.uniformName]!.value

    if (control.type === 'slider') {
      return control.index === undefined
        ? (value as number)
        : (value as number[])[control.index]!
    } else {
      return value as number
    }
  }

  const setControlValue = (control: ShaderControl, value: number) => {
    if (control.type === 'slider' && control.index !== undefined) {
      const values = uniforms[control.uniformName]!.value as [number, number]

      values[control.index] = value

      setUniform(control.uniformName, values)
    } else {
      setUniform(control.uniformName, value)
    }
  }

  const setControlChannel = (
    control: ShaderControlSlider,
    channel?: AudioChannelID
  ) => (control.channel = channel)

  const create = (
    fragSource: string,
    vertSource: string,
    parent?: HTMLElement
  ): void => {
    if (!program.value) {
      program.value = new ShaderProgram({
        fragSource,
        vertSource,
        uniforms,
        config: {
          animate: true,
          attachTo: parent,
          autoResize: true,
          height: window.innerHeight,
          width: window.innerWidth,
        },
      })
    }
  }

  const updateControls = (getChannelValue: GetChannelValue) => {
    for (const control of allControls) {
      if (control.type !== 'slider' || control.channel === undefined) continue

      const value = getChannelValue((control as ShaderControlSlider).channel!)

      setControlValue(control, control.min + value * control.range)
    }
  }

  const getUniform = (name: AppUniformName) => {
    return uniforms[name]?.value
  }

  const setUniform = (
    name: AppUniformName,
    value: ShaderProgramUniform['value']
  ) => {
    program.value!.setUniform(name as string, value)
    uniforms[name]!.value = value
  }

  const hasDefaultUniform = (name: AppUniformName): boolean | undefined => {
    const defaultUniform = APP_UNIFORMS[name]
    const currentUniform = uniforms[name]

    if (defaultUniform && currentUniform)
      return Array.isArray(defaultUniform.value)
        ? defaultUniform.value.every(
            (v, i) => v === (currentUniform.value! as number[])[i]
          )
        : defaultUniform.value === currentUniform.value
    else return false
  }

  const hasDefaultSettings = computed(() => {
    // let hasDefaults = true
    // for (const name in uniforms) {
    //   if (!hasDefaultUniform(name)) {
    //     console.log('false', name)
    //     hasDefaults = false
    //     break
    //   }
    // }
    // return hasDefaults
    return true
  })

  const resetUniform = (name: AppUniformName) => {
    const uniform = APP_UNIFORMS[name]

    if (uniform) {
      setUniform(name, structuredClone(uniform.value))
    }
  }

  const destroy = () => {
    program.value?.destroy()
    program.value = undefined
  }

  return {
    controls,
    getControlValue,
    setControlValue,
    setControlChannel,
    updateControls,
    hasDefaultSettings,
    hasDefaultUniform,
    create,
    destroy,
    program,
    uniforms,
    getUniform,
    setUniform,
    resetUniform,
    on(
      when = RENDER_HOOK_TYPES.beforeRender,
      fn: (...args: unknown[]) => unknown
    ) {
      return program.value!.on(when, fn)
    },
  }
})
