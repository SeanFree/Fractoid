# UI data flow

Thick arrows write, dotted arrows read, and thin arrows pass props or calls. The highlighted nodes are the two-way bindings for the shader controls.

```mermaid
flowchart TB
  subgraph consts["Defaults (consts)"]
    defaults["SCENE_CONTROLS, COLOR_CONTROLS,<br/>FRACTAL_CONTROLS"]
    appUniforms["APP_UNIFORMS"]
  end

  subgraph ui["Shader control components"]
    groups["SceneControls, ColorControls,<br/>FractalControls"]
    input["ShaderInput<br/>picks a component by control.type"]
    popover["ShaderPopover<br/>randomize and reset buttons"]

    subgraph slider["ShaderSliderInput"]
      uiSlider["UiSlider<br/>defineModel"]
      sliderValue(["value<br/>computed get / set"])
      uiChannel["UiSelect: Attach to<br/>defineModel"]
      sliderChannel(["channel<br/>computed get / set"])
    end

    subgraph discrete["ShaderSelectInput, ShaderSwitchInput"]
      uiDiscrete["UiSelect, UiSwitch<br/>defineModel"]
      discreteValue(["value<br/>computed get / set"])
    end
  end

  subgraph shadersStore["useShadersStore"]
    controls[("controls<br/>config and channel")]
    uniforms[("uniforms<br/>current values")]
    setControlChannel["setControlChannel"]
    setControlValue["setControlValue"]
    setUniform["setUniform"]
    bulk["randomizeAllControls<br/>resetAllControls"]
    updateControls["updateControls<br/>sliders with a channel"]
  end

  subgraph render["Rendering"]
    backdrop["ShaderBackdrop<br/>pan, zoom, beforeRender"]
    program["ShaderProgram<br/>WebGL uniforms"]
  end

  subgraph audio["Audio"]
    audioUi["Playback, seek, volume,<br/>playlist and equalizer"]
    audioStore[("useAudioStore")]
    audioController["AudioController"]
  end

  defaults -->|structuredClone| controls
  appUniforms -->|structuredClone| uniforms

  controls -.->|v-for| groups
  groups -->|control prop| input
  input --> slider
  input --> discrete

  uiSlider <==>|v-model| sliderValue
  uiChannel <==>|v-model| sliderChannel
  uiDiscrete <==>|v-model| discreteValue

  uniforms -.->|"get: getControlValue"| sliderValue
  sliderValue ==>|set| setControlValue
  controls -.->|"get: control.channel"| sliderChannel
  sliderChannel ==>|set| setControlChannel
  uniforms -.->|"get: getUniform"| discreteValue
  discreteValue ==>|set| setUniform

  setControlChannel ==> controls
  setControlValue --> setUniform
  setUniform ==> uniforms
  setUniform ==> program

  popover -->|click| bulk
  bulk --> setControlChannel
  bulk --> setControlValue

  program -->|beforeRender, every frame| backdrop
  backdrop -->|"updateControls(getChannelValue)"| updateControls
  controls -.->|channel, min, range| updateControls
  updateControls --> setControlValue
  backdrop -->|pan and zoom| setUniform

  audioStore -.->|state| audioUi
  audioUi ==>|actions| audioStore
  audioStore ==>|calls| audioController
  audioController -.->|events| audioStore
  audioStore -.->|getChannelValue| backdrop

  classDef binding fill:#0e7490,stroke:#67e8f9,stroke-width:2px,color:#ffffff
  classDef state fill:#7c2d12,stroke:#fdba74,stroke-width:2px,color:#ffffff
  class uiSlider,uiChannel,uiDiscrete,sliderValue,sliderChannel,discreteValue binding
  class controls,uniforms,audioStore state
```

- **A control's value** lives in `uniforms`, and its audio channel lives in `controls`. Components hold neither, their `computed` reads from the store and writes back through its setters.
- **Every value change** goes through `setUniform`, which updates the WebGL uniform and the reactive copy the UI reads.
- **Attached sliders** are written by audio on every frame through the same path, so the slider moves with the sound. It ignores the mouse while attached.
- **`ShaderSelectInput`** also sets any `optionUniforms` for the chosen option, such as `uC` for a fractal type.
