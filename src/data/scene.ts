import type { TransitionId } from './curriculum'
export const SCENE_DURATION = 12
export const beatMarkers = [
  { time: 0, label: 'Arrival', note: 'First image: set the question and level of orientation' },
  { time: 2.4, label: 'Offer', note: 'The relationship becomes visible through a gesture' },
  { time: 4.8, label: 'Refusal', note: 'The listener’s reaction becomes the dramatic event' },
  { time: 7.2, label: 'Envelope', note: 'A detail changes what the audience understands' },
  { time: 9.6, label: 'Decision', note: 'Hold recognition until the choice registers' },
  { time: 11.2, label: 'Exit', note: 'Final image: leave a consequence and a transition' },
]
export const transitionMeta: Record<TransitionId, { label: string; description: string }> = {
  cut: { label: 'Cut', description: 'Immediate change. The simplest and strongest default for continuous attention and action.' },
  dissolve: { label: 'Dissolve', description: 'Overlap images to soften a boundary or suggest linkage and elapsed time.' },
  match: { label: 'Match cut', description: 'Connect a shared shape, movement, or idea across the two shots.' },
  whip: { label: 'Whip pan', description: 'Use directional blur to sustain energy, sweep across space, or hide a join.' },
  smash: { label: 'Smash cut', description: 'Create abrupt contrast, shock, interruption, or comedy.' },
  fade: { label: 'Fade', description: 'Pass through black for a firm entrance, exit, or chapter boundary.' },
}
