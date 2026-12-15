// Sound state and cue rules for the view. Phaser-free so tests run without a browser.

export type SoundCue = 'place' | 'sale' | 'clean' | 'save' | 'load' | 'error'

export const SOUND_CUES: readonly SoundCue[] = ['place', 'sale', 'clean', 'save', 'load', 'error']

export interface SoundOutput {
  play(cue: SoundCue): void
}

export interface SoundState {
  muted: boolean
}

export function createSoundState(): SoundState {
  return { muted: false }
}

export function toggleMute(state: SoundState): SoundState {
  return { muted: !state.muted }
}

export function muteLabel(state: SoundState): string {
  return state.muted ? 'sound: off' : 'sound: on'
}

// Playback errors are contained here so a broken audio device never blocks play.
export function playCue(state: SoundState, output: SoundOutput, cue: SoundCue): boolean {
  if (state.muted) {
    return false
  }
  try {
    output.play(cue)
    return true
  } catch {
    return false
  }
}

export const CUE_FREQUENCIES: Record<SoundCue, number> = {
  place: 440,
  sale: 660,
  clean: 520,
  save: 740,
  load: 580,
  error: 180,
}

export const CUE_DURATIONS: Record<SoundCue, number> = {
  place: 0.12,
  sale: 0.1,
  clean: 0.14,
  save: 0.09,
  load: 0.09,
  error: 0.2,
}
