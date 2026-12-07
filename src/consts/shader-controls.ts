import type { AudioChannelID, ShaderControl, UiSelectOption } from '@/types'
import { AUDIO_CHANNELS } from './audio'

export const COLOR_CONTROLS: ShaderControl[] = [
  {
    type: 'switch',
    label: 'Update hue over time',
    uniformName: 'uTimeUpdateHue',
  },
  {
    type: 'slider',
    label: 'Hue Base',
    min: 0,
    max: 1,
    step: 0.001,
    range: 1,
    uniformName: 'uHueBase',
  },
  {
    type: 'slider',
    channel: AUDIO_CHANNELS.MID,
    label: 'Hue Range',
    min: 0,
    max: 1,
    step: 0.001,
    range: 1,
    uniformName: 'uHueRange',
  },
  {
    type: 'slider',
    label: 'Hue Multiplier',
    min: 0.001,
    max: 0.1,
    step: 0.001,
    range: 0.099,
    uniformName: 'uHueMultiplier',
  },
  {
    type: 'slider',
    channel: AUDIO_CHANNELS.SUB_BASS,
    label: 'Saturation Base',
    min: 0,
    max: 1,
    step: 0.01,
    range: 1,
    uniformName: 'uSaturationBase',
  },
  {
    type: 'slider',
    label: 'Saturation Range',
    min: 0,
    max: 1,
    step: 0.01,
    range: 1,
    uniformName: 'uSaturationRange',
  },
  {
    type: 'slider',
    channel: AUDIO_CHANNELS.PRESENCE,
    label: 'Lightness Base',
    min: 0,
    max: 1,
    step: 0.01,
    range: 1,
    uniformName: 'uLightnessBase',
  },
  {
    type: 'slider',
    channel: AUDIO_CHANNELS.BRILLIANCE,
    label: 'Lightness Range',
    min: 0,
    max: 1,
    step: 0.01,
    range: 1,
    uniformName: 'uLightnessRange',
  },
]

export const FRACTAL_CONTROLS: ShaderControl[] = [
  {
    type: 'select',
    uniformName: 'uFractalType',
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
  },
  {
    type: 'switch',
    uniformName: 'uOrbitTrap',
    label: 'Orbit trap',
  },
  {
    type: 'slider',
    uniformName: 'uTrapWidth',
    label: 'Trap Width',
    max: 0.5,
    min: 0.01,
    range: 0.49,
    step: 0.001,
  },
  {
    type: 'slider',
    uniformName: 'uPower',
    label: 'Power',
    min: 2,
    max: 4,
    step: 1,
    range: 2,
    disableAttach: true,
  },
  {
    type: 'slider',
    uniformName: 'uC',
    label: 'C Base X',
    max: 1.5,
    min: -1.5,
    step: 0.001,
    range: 3,
    index: 0,
    origin: 0,
  },
  {
    type: 'slider',
    uniformName: 'uC',
    label: 'C Base Y',
    max: 1.5,
    min: -1.5,
    step: 0.001,
    range: 3,
    index: 1,
    origin: 0,
  },
  {
    type: 'slider',
    uniformName: 'uCRotation',
    channel: AUDIO_CHANNELS.HIGH_MID,
    label: 'C Rotate Range',
    max: 2,
    min: 0,
    step: 0.001,
    range: 2,
  },
  {
    type: 'slider',
    uniformName: 'uZMax',
    channel: AUDIO_CHANNELS.BRILLIANCE,
    label: 'Z Max',
    max: 2,
    min: 1,
    step: 0.01,
    range: 1,
  },
]

export const SCENE_CONTROLS: ShaderControl[] = [
  {
    type: 'switch',
    label: 'Rotate scene',
    uniformName: 'uRotateScene',
  },
  {
    type: 'select',
    label: 'Shading',
    uniformName: 'uShadingType',
    options: [
      { label: 'Bands', value: 0 },
      { label: 'Smooth', value: 1 },
      { label: 'Bubbles', value: 2 },
    ],
  },
  {
    type: 'slider',
    uniformName: 'uZoom',
    channel: AUDIO_CHANNELS.BRILLIANCE,
    label: 'Zoom',
    max: 1,
    min: 0,
    step: 0.01,
    range: 1,
  },
  {
    type: 'slider',
    uniformName: 'uZoomRange',
    channel: AUDIO_CHANNELS.BASS,
    label: 'Zoom Range',
    max: 1,
    min: 0,
    step: 0.01,
    range: 1,
  },
  {
    type: 'slider',
    uniformName: 'uGlowIntensity',
    channel: AUDIO_CHANNELS.PRESENCE,
    label: 'Glow Intensity',
    max: 1,
    min: 0,
    step: 0.01,
    range: 1,
  },
]

export const AUDIO_CHANNEL_OPTIONS: UiSelectOption<AudioChannelID | null>[] = [
  {
    label: 'None',
    value: null,
  },
  {
    label: 'Sub Bass',
    value: AUDIO_CHANNELS.SUB_BASS!,
  },
  {
    label: 'Bass',
    value: AUDIO_CHANNELS.BASS!,
  },
  {
    label: 'Low Mid',
    value: AUDIO_CHANNELS.LOW_MID!,
  },
  {
    label: 'Mid',
    value: AUDIO_CHANNELS.MID!,
  },
  {
    label: 'High Mid',
    value: AUDIO_CHANNELS.HIGH_MID!,
  },
  {
    label: 'Presence',
    value: AUDIO_CHANNELS.PRESENCE!,
  },
  {
    label: 'Brilliance',
    value: AUDIO_CHANNELS.BRILLIANCE!,
  },
]
