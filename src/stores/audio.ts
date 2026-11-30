import { computed, ref, toRaw } from 'vue'
import { defineStore } from 'pinia'
import { AudioController } from '@/audio'

import type { RepeatType, AudioEvent, AudioTrack } from '@/audio'
import type { AudioChannelID, AudioTrackParams } from '@/types'
import { useLocalStorage } from '@vueuse/core'
import { GRAPHIC_EQ_FLAT } from '@/consts'

export const useAudioStore = defineStore('audio', () => {
  const controller = ref<AudioController>()
  const loading = ref(false)
  const unsubscribeHandlers = ref<(() => void)[]>([])
  const setLoading = (value: boolean) => (loading.value = value)

  const playing = ref(false)
  const setPlaying = (value: boolean) => (playing.value = value)

  const currentTrack = ref<AudioTrack>()
  const setCurrentTrack = (track?: AudioTrack) => {
    if (track) {
      controller.value!.currentTrack = track
    }
    currentTrack.value = track || controller.value?.currentTrack
  }

  const savedEq = useLocalStorage('fractoid-eq', {
    name: 'flat',
    preset: { ...GRAPHIC_EQ_FLAT },
  })

  const isShuffled = ref(false)
  const tracks = ref<AudioTrack[]>()
  const setTracks = () => (tracks.value = controller.value?.tracks || [])
  const trackId = computed(() => currentTrack.value?.id || '')

  const currentTime = ref(0)
  const setCurrentTime = (value?: number) => {
    if (value !== undefined) {
      controller.value!.currentTime = value as number
    }

    currentTime.value = controller.value?.currentTime as number
  }

  const volume = ref(0)
  const setVolume = (value?: number) => {
    if ((value as number) >= 0) {
      controller.value!.volume = value as number
    }

    volume.value = controller.value?.volume as number
  }

  const on = (event: AudioEvent, handler: () => void) => {
    const off = controller.value!.on(event, handler)

    unsubscribeHandlers.value.push(off)

    return off
  }

  const create = (parent: HTMLAudioElement) => {
    if (!controller.value) {
      controller.value = new AudioController(parent)

      controller.value.eqPreset = savedEq.value.preset
      controller.value.eqPresetName = savedEq.value.name

      setVolume()

      on('play', () => setPlaying(true))
      on('pause', () => setPlaying(false))
      on('loading', () => setLoading(true))
      on('loaded', () => {
        setLoading(false)
        setTracks()
        setCurrentTrack()
      })
      on('timeupdate', () => setCurrentTime())
      on('skip', () => setCurrentTrack())
      on('shuffle', () => {
        isShuffled.value = true
        setTracks()
      })
      on('unshuffle', () => {
        isShuffled.value = false
        setTracks()
      })
      on('eqPresetChange', () => {
        savedEq.value = {
          name: controller.value!.eqPresetName,
          preset: controller.value!.eqPreset,
        }
      })
    }
  }

  // Called every frame, so they use the raw controller instead of Vue's proxy
  const updateAnalyser = () => toRaw(controller.value)?.updateAnalyser()
  const getChannelValue = (channelId: AudioChannelID) =>
    toRaw(controller.value)?.getChannelValue(channelId) ?? 0

  const addAll = (items: (File | AudioTrackParams)[]) => {
    return controller.value?.addAll(items)
  }
  const addTrackList = (url: string) => {
    return controller.value?.addTrackList(url)
  }
  const disconnect = () => {
    controller.value?.disconnect()

    unsubscribeHandlers.value.forEach((fn) => fn())
  }
  const play = () => {
    return controller.value?.play()
  }
  const pause = () => {
    return controller.value?.pause()
  }
  const togglePlayback = () => {
    if (playing.value) pause()
    else play()
  }
  const skipNext = () => {
    return controller.value?.skipNext()
  }
  const skipPrevious = () => {
    return controller.value?.skipPrevious()
  }

  const repeat = ref<RepeatType>('all')
  const toggleRepeat = () => {
    let type: RepeatType = 'all'

    if (repeat.value === 'all') {
      type = 'one'
    } else if (repeat.value === 'one') {
      type = 'off'
    } else {
      type = 'all'
    }

    controller.value!.emit('playthroughChange', type)
    repeat.value = type
  }
  const toggleShuffle = () =>
    (controller.value!.shuffleTracks = !controller.value?.shuffleTracks)

  return {
    controller,
    loading,
    playing,
    isShuffled,
    toggleShuffle,
    currentTime,
    setCurrentTime,
    currentTrack,
    setCurrentTrack,
    trackId,
    tracks,
    create,
    updateAnalyser,
    getChannelValue,
    volume,
    setVolume,
    addAll,
    addTrackList,
    disconnect,
    togglePlayback,
    repeat,
    play,
    pause,
    skipNext,
    skipPrevious,
    toggleRepeat,
  }
})
