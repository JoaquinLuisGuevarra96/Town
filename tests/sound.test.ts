import { expect, test } from 'vitest'

import mainSource from '../src/main.ts?raw'
import {
  createSoundState,
  muteLabel,
  playCue,
  SOUND_CUES,
  toggleMute,
  type SoundCue,
  type SoundOutput,
} from '../src/sound'

test('FR-011 cue set covers place building, sale, cleaning, save, load and error', () => {
  expect([...SOUND_CUES]).toEqual(['place', 'sale', 'clean', 'save', 'load', 'error'])
  expect(new Set(SOUND_CUES).size).toBe(SOUND_CUES.length)
})

test('FR-012 unmuted plays and muted suppresses', () => {
  const played: SoundCue[] = []
  const output: SoundOutput = { play: (cue) => played.push(cue) }

  const unmuted = createSoundState()
  expect(playCue(unmuted, output, 'sale')).toBe(true)
  expect(played).toEqual(['sale'])

  const muted = toggleMute(unmuted)
  expect(playCue(muted, output, 'sale')).toBe(false)
  expect(played).toEqual(['sale'])
})

test('FR-012 mute defaults to unmuted and toggles', () => {
  const fresh = createSoundState()
  expect(fresh.muted).toBe(false)
  expect(muteLabel(fresh)).toBe('sound: on')

  const off = toggleMute(fresh)
  expect(off.muted).toBe(true)
  expect(muteLabel(off)).toBe('sound: off')

  const on = toggleMute(off)
  expect(on.muted).toBe(false)
  expect(muteLabel(on)).toBe('sound: on')
})

test('FR-011 playback failure does not block', () => {
  const broken: SoundOutput = {
    play: () => {
      throw new Error('audio device unavailable')
    },
  }
  const state = createSoundState()
  expect(() => playCue(state, broken, 'place')).not.toThrow()
  expect(playCue(state, broken, 'error')).toBe(false)
})

test('FR-011 and FR-012 view wiring triggers cues, binds key M and shows mute state', () => {
  expect(mainSource).toMatch(/playCue\(/)
  for (const cue of SOUND_CUES) {
    expect(mainSource).toContain(`'${cue}'`)
  }
  expect(mainSource).toMatch(/keydown-M/)
  expect(mainSource).toMatch(/toggleMute\(/)
  expect(mainSource).toMatch(/muteLabel\(this\.soundState\)/)
  expect(mainSource).toMatch(/stats\.salesCount/)
})
