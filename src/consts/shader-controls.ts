import type { AudioChannelID, ShaderControl, UiSelectOption } from '@/types'

import { AUDIO_CHANNELS } from './audio'

export const COLOR_CONTROLS: ShaderControl[] = [
  {
    label: 'Update hue over time',
    type: 'switch',
    uniformName: 'uTimeUpdateHue',
  },
  {
    label: 'Hue Base',
    max: 1,
    min: 0,
    range: 1,
    step: 0.001,
    type: 'slider',
    uniformName: 'uHueBase',
  },
  {
    channel: AUDIO_CHANNELS.MID,
    label: 'Hue Range',
    max: 1,
    min: 0,
    range: 1,
    step: 0.001,
    type: 'slider',
    uniformName: 'uHueRange',
  },
  {
    label: 'Hue Multiplier',
    max: 0.1,
    min: 0.001,
    range: 0.099,
    step: 0.001,
    type: 'slider',
    uniformName: 'uHueMultiplier',
  },
  {
    channel: AUDIO_CHANNELS.SUB_BASS,
    label: 'Saturation Base',
    max: 1,
    min: 0,
    range: 1,
    step: 0.01,
    type: 'slider',
    uniformName: 'uSaturationBase',
  },
  {
    label: 'Saturation Range',
    max: 1,
    min: 0,
    range: 1,
    step: 0.01,
    type: 'slider',
    uniformName: 'uSaturationRange',
  },
  {
    channel: AUDIO_CHANNELS.PRESENCE,
    label: 'Lightness Base',
    max: 1,
    min: 0,
    range: 1,
    step: 0.01,
    type: 'slider',
    uniformName: 'uLightnessBase',
  },
  {
    channel: AUDIO_CHANNELS.BRILLIANCE,
    label: 'Lightness Range',
    max: 1,
    min: 0,
    range: 1,
    step: 0.01,
    type: 'slider',
    uniformName: 'uLightnessRange',
  },
]

export const FRACTAL_CONTROLS: ShaderControl[] = [
  {
    label: 'Type',
    options: [
      {
        label: 'Julia',
        value: 0,
      },
      {
        label: 'Burning Ship',
        value: 1,
      },
      {
        label: 'Tricorn',
        value: 2,
      },
      {
        label: 'Celtic',
        value: 3,
      },
      {
        label: 'Phoenix',
        value: 4,
      },
      {
        label: 'Lambda',
        value: 5,
      },
    ],
    optionUniforms: {
      0: {
        uC: [-0.302, 0.672],
      },
      1: {
        uC: [-0.945, -0.112],
      },
      2: {
        uC: [0.162, -0.513],
      },
      3: {
        uC: [-0.854, 0.171],
      },
      4: {
        uC: [-0.379, 0.521],
      },
      5: {
        uC: [1.032, -0.596],
      },
    },
    type: 'select',
    uniformName: 'uFractalType',
  },
  {
    label: 'Orbit trap',
    type: 'switch',
    uniformName: 'uOrbitTrap',
  },
  {
    label: 'Trap Width',
    max: 0.5,
    min: 0.01,
    range: 0.49,
    step: 0.001,
    type: 'slider',
    uniformName: 'uTrapWidth',
  },
  {
    disableAttach: true,
    label: 'Power',
    max: 4,
    min: 2,
    range: 2,
    step: 1,
    type: 'slider',
    uniformName: 'uPower',
  },
  {
    index: 0,
    label: 'C Base X',
    max: 1.5,
    min: -1.5,
    origin: 0,
    range: 3,
    step: 0.001,
    type: 'slider',
    uniformName: 'uC',
  },
  {
    index: 1,
    label: 'C Base Y',
    max: 1.5,
    min: -1.5,
    origin: 0,
    range: 3,
    step: 0.001,
    type: 'slider',
    uniformName: 'uC',
  },
  {
    channel: AUDIO_CHANNELS.HIGH_MID,
    label: 'C Rotate Range',
    max: 2,
    min: 0,
    range: 2,
    step: 0.001,
    type: 'slider',
    uniformName: 'uCRotation',
  },
  {
    channel: AUDIO_CHANNELS.BRILLIANCE,
    label: 'Z Max',
    max: 2,
    min: 1,
    range: 1,
    step: 0.01,
    type: 'slider',
    uniformName: 'uZMax',
  },
]

export const SCENE_CONTROLS: ShaderControl[] = [
  {
    label: 'Rotate scene',
    type: 'switch',
    uniformName: 'uRotateScene',
  },
  {
    label: 'Shading',
    options: [
      { label: 'Bands', value: 0 },
      { label: 'Smooth', value: 1 },
      { label: 'Bubbles', value: 2 },
    ],
    type: 'select',
    uniformName: 'uShadingType',
  },
  {
    channel: AUDIO_CHANNELS.BRILLIANCE,
    label: 'Zoom',
    max: 1,
    min: 0,
    range: 1,
    step: 0.01,
    type: 'slider',
    uniformName: 'uZoom',
  },
  {
    channel: AUDIO_CHANNELS.BASS,
    label: 'Zoom Range',
    max: 1,
    min: 0,
    range: 1,
    step: 0.01,
    type: 'slider',
    uniformName: 'uZoomRange',
  },
  {
    channel: AUDIO_CHANNELS.PRESENCE,
    label: 'Glow Intensity',
    max: 1,
    min: 0,
    range: 1,
    step: 0.01,
    type: 'slider',
    uniformName: 'uGlowIntensity',
  },
]

export const AUDIO_CHANNEL_OPTIONS: UiSelectOption<AudioChannelID | null>[] = [
  {
    label: 'None',
    value: null,
  },
  {
    label: 'Sub Bass',
    value: AUDIO_CHANNELS.SUB_BASS,
  },
  {
    label: 'Bass',
    value: AUDIO_CHANNELS.BASS,
  },
  {
    label: 'Low Mid',
    value: AUDIO_CHANNELS.LOW_MID,
  },
  {
    label: 'Mid',
    value: AUDIO_CHANNELS.MID,
  },
  {
    label: 'High Mid',
    value: AUDIO_CHANNELS.HIGH_MID,
  },
  {
    label: 'Presence',
    value: AUDIO_CHANNELS.PRESENCE,
  },
  {
    label: 'Brilliance',
    value: AUDIO_CHANNELS.BRILLIANCE,
  },
]
