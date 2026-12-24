import { defineStore } from 'pinia'
import { reactive, shallowRef, toRaw } from 'vue'

import type {
  AppUniformName,
  AudioChannelID,
  ShaderControl,
  ShaderControlSlider,
  ShaderProgramUniform,
  ShaderProgramUniforms,
} from '@/types'

import { APP_UNIFORMS, RENDER_HOOK_TYPES } from '@/consts'
import {
  AUDIO_CHANNEL_OPTIONS,
  COLOR_CONTROLS,
  FRACTAL_CONTROLS,
  SCENE_CONTROLS,
} from '@/consts/shader-controls'
import { ShaderProgram } from '@/shaders'
import { FLOOR, nearestMultiple, rand, randIn, ROUND } from '@/utils'

type GetChannelValue = (id: AudioChannelID) => number

const DEFAULT_CONTROLS = {
  color: COLOR_CONTROLS,
  fractal: FRACTAL_CONTROLS,
  scene: SCENE_CONTROLS,
}

const ALL_CONTROLS = Object.values(DEFAULT_CONTROLS).flat()

const setControlChannel = (
  control: ShaderControlSlider,
  channel?: AudioChannelID,
) => (control.channel = channel)

export const useShadersStore = defineStore('shaders', () => {
  const program = shallowRef<ShaderProgram>()

  const uniforms = reactive<ShaderProgramUniforms>(
    structuredClone(APP_UNIFORMS),
  )

  const controls = reactive(structuredClone(DEFAULT_CONTROLS))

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

  const create = (
    fragSource: string,
    vertSource: string,
    parent?: HTMLElement,
  ): void => {
    if (!program.value) {
      program.value = new ShaderProgram({
        config: {
          animate: true,
          attachTo: parent,
          autoResize: true,
          height: window.innerHeight,
          width: window.innerWidth,
        },
        fragSource,
        uniforms,
        vertSource,
      })
    }
  }

  const updateControls = (getChannelValue: GetChannelValue) => {
    for (const control of allControls) {
      if (control.type !== 'slider' || control.channel === undefined) continue

      const value = getChannelValue(control.channel)

      setControlValue(control, control.min + value * control.range)
    }
  }

  const getUniform = (name: AppUniformName) => {
    return uniforms[name]?.value
  }

  const setUniform = (
    name: AppUniformName,
    value: ShaderProgramUniform['value'],
  ) => {
    program.value!.setUniform(name, value)
    uniforms[name]!.value = value
  }

  const hasDefaultUniform = (name: AppUniformName): boolean | undefined => {
    const defaultUniform = APP_UNIFORMS[name]
    const currentUniform = uniforms[name]

    if (defaultUniform && currentUniform)
      return Array.isArray(defaultUniform.value)
        ? defaultUniform.value.every(
            (v, i) => v === (currentUniform.value! as number[])[i],
          )
        : defaultUniform.value === currentUniform.value
    else return false
  }

  const resetUniform = (name: AppUniformName) => {
    const uniform = APP_UNIFORMS[name]

    if (uniform) {
      setUniform(name, structuredClone(uniform.value))
    }
  }

  const resetControl = (control: ShaderControl) => {
    const uniformDefaults = APP_UNIFORMS[control.uniformName]
    const controlDefaults = ALL_CONTROLS.find(
      ({ label }) => label === control.label,
    )

    let defaultValue: number = uniformDefaults.value as number

    if (control.type === 'slider') {
      if (control.index !== undefined) {
        defaultValue = (uniformDefaults.value as number[])[control.index]!
      }

      setControlChannel(
        control,
        (controlDefaults as ShaderControlSlider)?.channel,
      )
    }

    if (control.type === 'select' && control.optionUniforms) {
      for (const name in control.optionUniforms[defaultValue]) {
        resetUniform(name as AppUniformName)
      }
    }

    setControlValue(control, defaultValue)
  }

  const resetAllControls = () => {
    for (const control of Object.values(controls).flat()) {
      resetControl(control)
    }
  }

  const randomizeControl = (control: ShaderControl) => {
    switch (control.type) {
      case 'select':
        setControlValue(
          control,
          control.options[FLOOR(rand(control.options.length))]!.value,
        )
        break
      case 'slider':
        if (!control.disableAttach) {
          const channelId =
            AUDIO_CHANNEL_OPTIONS[FLOOR(rand(AUDIO_CHANNEL_OPTIONS.length))]!
              .value

          setControlChannel(control, channelId ?? undefined)
        }

        if (control.channel === undefined) {
          setControlValue(
            control,
            nearestMultiple(randIn(control.min, control.max), control.step),
          )
        }
        break
      case 'switch':
        setControlValue(control, ROUND(rand(1)))
        break
    }
  }

  const randomizeAllControls = () => {
    for (const control of Object.values(controls).flat()) {
      randomizeControl(control)
    }
  }

  const destroy = () => {
    program.value?.destroy()
    program.value = undefined
  }

  return {
    controls,
    create,
    destroy,
    getControlValue,
    getUniform,
    hasDefaultUniform,
    on(
      when = RENDER_HOOK_TYPES.beforeRender,
      fn: (...args: unknown[]) => unknown,
    ) {
      return program.value!.on(when, fn)
    },
    program,
    randomizeAllControls,
    randomizeControl,
    resetAllControls,
    resetControl,
    resetUniform,
    setControlChannel,
    setControlValue,
    setUniform,
    uniforms,
    updateControls,
  }
})
