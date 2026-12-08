import PhArrowCounterClockwise from '~icons/ph/arrow-counter-clockwise'
import PhArrowsInCardinal from '~icons/ph/arrows-in-cardinal'
import PhArrowSquareOut from '~icons/ph/arrow-square-out'
import PhCaretDown from '~icons/ph/caret-down'
import PhCaretLeft from '~icons/ph/caret-left'
import PhCaretRight from '~icons/ph/caret-right'
import PhCaretUp from '~icons/ph/caret-up'
import PhCheck from '~icons/ph/check'
import PhCheckCircle from '~icons/ph/check-circle'
import PhCircleNotch from '~icons/ph/circle-notch'
import PhCopy from '~icons/ph/copy'
import PhCornersIn from '~icons/ph/corners-in'
import PhCornersOut from '~icons/ph/corners-out'
import PhDotsThreeVertical from '~icons/ph/dots-three-vertical'
import PhEqualizer from '~icons/ph/equalizer'
import PhEye from '~icons/ph/eye'
import PhEyeSlash from '~icons/ph/eye-slash'
import PhFileAudio from '~icons/ph/file-audio'
import PhFilmSlate from '~icons/ph/film-slate'
import PhFloppyDisk from '~icons/ph/floppy-disk'
import PhGitCommit from '~icons/ph/git-commit'
import PhGithubLogo from '~icons/ph/github-logo'
import PhImageBroken from '~icons/ph/image-broken'
import PhInfo from '~icons/ph/info'
import PhKeyboard from '~icons/ph/keyboard'
import PhMagnifyingGlass from '~icons/ph/magnifying-glass'
import PhMicrophone from '~icons/ph/microphone'
import PhMoon from '~icons/ph/moon'
import PhPalette from '~icons/ph/palette'
import PhPauseFill from '~icons/ph/pause-fill'
import PhPlayFill from '~icons/ph/play-fill'
import PhPlaylist from '~icons/ph/playlist'
import PhQuestion from '~icons/ph/question'
import PhRepeat from '~icons/ph/repeat'
import PhRepeatOnce from '~icons/ph/repeat-once'
import PhScreencast from '~icons/ph/screencast'
import PhShareNetwork from '~icons/ph/share-network'
import PhShuffle from '~icons/ph/shuffle'
import PhSkipBackFill from '~icons/ph/skip-back-fill'
import PhSkipForwardFill from '~icons/ph/skip-forward-fill'
import PhSlidersHorizontal from '~icons/ph/sliders-horizontal'
import PhSpeakerHigh from '~icons/ph/speaker-high'
import PhSpeakerLow from '~icons/ph/speaker-low'
import PhSpeakerNone from '~icons/ph/speaker-none'
import PhSpeakerX from '~icons/ph/speaker-x'
import PhSpeedometer from '~icons/ph/speedometer'
import PhSun from '~icons/ph/sun'
import PhSwap from '~icons/ph/swap'
import PhTrash from '~icons/ph/trash'
import PhTrayArrowDown from '~icons/ph/tray-arrow-down'
import PhUploadSimple from '~icons/ph/upload-simple'
import PhWarning from '~icons/ph/warning'
import PhWaves from '~icons/ph/waves'
import PhX from '~icons/ph/x'
import PhXCircle from '~icons/ph/x-circle'
import KoFiSymbol from '~icons/app/kofi_symbol'

export const icons = {
  addFile: PhFileAudio,
  audioChannel: PhGitCommit,
  caretDown: PhCaretDown,
  caretLeft: PhCaretLeft,
  caretRight: PhCaretRight,
  caretUp: PhCaretUp,
  check: PhCheck,
  checkCircle: PhCheckCircle,
  close: PhX,
  color: PhPalette,
  controls: PhSlidersHorizontal,
  copy: PhCopy,
  dark: PhMoon,
  delete: PhTrash,
  dropFile: PhTrayArrowDown,
  equalizer: PhEqualizer,
  error: PhXCircle,
  externalLink: PhArrowSquareOut,
  fractal: PhWaves,
  fullscreen: PhCornersOut,
  fullscreenExit: PhCornersIn,
  github: PhGithubLogo,
  help: PhQuestion,
  hide: PhEyeSlash,
  info: PhInfo,
  keyboard: PhKeyboard,
  kofi: KoFiSymbol,
  light: PhSun,
  loading: PhCircleNotch,
  microphone: PhMicrophone,
  missingArtwork: PhImageBroken,
  more: PhDotsThreeVertical,
  pause: PhPauseFill,
  performance: PhSpeedometer,
  play: PhPlayFill,
  playlist: PhPlaylist,
  randomize: PhSwap,
  recenter: PhArrowsInCardinal,
  repeat: PhRepeat,
  repeatOne: PhRepeatOnce,
  reset: PhArrowCounterClockwise,
  save: PhFloppyDisk,
  scene: PhFilmSlate,
  screenCapture: PhScreencast,
  search: PhMagnifyingGlass,
  share: PhShareNetwork,
  show: PhEye,
  shuffle: PhShuffle,
  skipNext: PhSkipForwardFill,
  skipPrevious: PhSkipBackFill,
  upload: PhUploadSimple,
  volumeDown: PhSpeakerLow,
  volumeMute: PhSpeakerNone,
  volumeOff: PhSpeakerX,
  volumeUp: PhSpeakerHigh,
  warning: PhWarning,
}

export type IconName = keyof typeof icons
