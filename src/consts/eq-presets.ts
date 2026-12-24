import type { GraphicEqPreset, GraphicEqPresetName } from '@/types'

export const GRAPHIC_EQ_FLAT: GraphicEqPreset = {
  1000: 0,
  10000: 0,
  128: 0,
  13000: 0,
  16000: 0,
  2000: 0,
  256: 0,
  32: 0,
  4000: 0,
  512: 0,
  64: 0,
  8000: 0,
}

export const GRAPHIC_EQ_ACOUSTIC: GraphicEqPreset = {
  1000: 1.75,
  10000: 1.75,
  128: 3.25,
  13000: -0.5,
  16000: -0.75,
  2000: 3,
  256: 0.5,
  32: 4.5,
  4000: 4,
  512: 1.75,
  64: 4,
  8000: 3,
}

export const GRAPHIC_EQ_ELECTRONIC: GraphicEqPreset = {
  1000: 2,
  10000: 3.75,
  128: 1.5,
  13000: 4,
  16000: 4.5,
  2000: 1,
  256: 0,
  32: 5,
  4000: 1.25,
  512: -2,
  64: 4.75,
  8000: 3.25,
}

export const GRAPHIC_EQ_LATIN: GraphicEqPreset = {
  1000: -2,
  10000: 3,
  128: 0,
  13000: 3.5,
  16000: 4,
  2000: -2,
  256: 0,
  32: 5,
  4000: 0,
  512: -2,
  64: 3,
  8000: 2,
}

export const GRAPHIC_EQ_PIANO: GraphicEqPreset = {
  1000: 1.5,
  10000: 3,
  128: 0,
  13000: 3.25,
  16000: 3.5,
  2000: 3.5,
  256: 2.5,
  32: 3,
  4000: 4.5,
  512: 3,
  64: 2,
  8000: 3,
}

export const GRAPHIC_EQ_POP: GraphicEqPreset = {
  1000: 3.5,
  10000: -1,
  128: 0,
  13000: -1.25,
  16000: -1.5,
  2000: 2.5,
  256: 2.5,
  32: -1.5,
  4000: 0,
  512: 3.5,
  64: -1,
  8000: -0.5,
}

export const GRAPHIC_EQ_ROCK: GraphicEqPreset = {
  1000: -1,
  10000: 3.75,
  128: 3,
  13000: 4.25,
  16000: 4.5,
  2000: 0.5,
  256: 1.5,
  32: 5.5,
  4000: 2.75,
  512: -0.5,
  64: 4,
  8000: 3.25,
}

export const GRAPHIC_EQ_BASS_BOOST: GraphicEqPreset = {
  1000: 0.25,
  10000: -0.25,
  128: 3.25,
  13000: -0.75,
  16000: -1.5,
  2000: 0,
  256: 2.75,
  32: 5.5,
  4000: 0,
  512: 1.75,
  64: 4.25,
  8000: 0,
}

export const GRAPHIC_EQ_PRESET_MAP: {
  [key in GraphicEqPresetName]: GraphicEqPreset
} = {
  acoustic: GRAPHIC_EQ_ACOUSTIC,
  bass: GRAPHIC_EQ_BASS_BOOST,
  electronic: GRAPHIC_EQ_ELECTRONIC,
  flat: GRAPHIC_EQ_FLAT,
  latin: GRAPHIC_EQ_LATIN,
  piano: GRAPHIC_EQ_PIANO,
  pop: GRAPHIC_EQ_POP,
  rock: GRAPHIC_EQ_ROCK,
}
