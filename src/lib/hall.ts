import { standardBooths, customBooths, type Plot } from './content'

/** Shared timing model for the 3D hall: used by the scene and by the HUD counter. */
export const PLAN_W = 1000
export const PLAN_H = 560
export const toX = (x: number) => (x - 500) / 100
export const toZ = (y: number) => (y - 280) / 100

export type BoothSpec = {
  kind: 'standard' | 'custom'
  plot: Plot
  index: number
  colorIndex: number
  /** progress (0–1) at which this booth starts building */
  t0: number
  /** how much of the timeline its build takes */
  dur: number
}

export const boothSpecs: BoothSpec[] = [
  ...standardBooths.map<BoothSpec>((plot, i) => ({
    kind: 'standard',
    plot,
    index: i,
    colorIndex: (i * 7) % 3,
    t0: 0.03 + ((plot.y - 70) / 390) * 0.42 + ((i % 10) / 10) * 0.08,
    dur: 0.2,
  })),
  ...customBooths.map<BoothSpec>((plot, i) => ({
    kind: 'custom',
    plot,
    index: i,
    colorIndex: i % 3,
    t0: 0.22 + i * 0.055,
    dur: 0.24,
  })),
]

export const TOTAL_BOOTHS = boothSpecs.length

export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
export const easeOut = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(1 - t, 3))

export function builtCount(p: number) {
  let n = 0
  for (const b of boothSpecs) if (p >= b.t0 + b.dur) n++
  return n
}

/** 0 → Day 0 18:00, 1 → Day 1 10:00 */
export function clockLabel(p: number) {
  const total = 18 * 60 + Math.round(p * 960)
  const day = total >= 1440 ? 1 : 0
  const hh = Math.floor((total % 1440) / 60)
  const mm = total % 60
  return `Day ${day} · ${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}${p >= 0.999 ? ' · Doors open' : ''}`
}
