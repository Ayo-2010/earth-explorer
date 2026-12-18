import { clamp } from './utils'

export interface Segment {
  a: [number, number]
  b: [number, number]
}

/**
 * Marching squares contour extraction.
 * `values` is a 2D grid with x increasing along row index and y increasing down.
 * Returns line segments in normalised grid coordinates (0–1).
 */
export function marchingSquares(values: number[][], level: number): Segment[] {
  const rows = values.length
  const cols = values[0]?.length ?? 0
  const segments: Segment[] = []

  const interp = (v1: number, v2: number) => {
    const d = v2 - v1
    return Math.abs(d) < 1e-9 ? 0.5 : clamp((level - v1) / d)
  }

  for (let y = 0; y < rows - 1; y++) {
    for (let x = 0; x < cols - 1; x++) {
      const tl = values[y][x]
      const tr = values[y][x + 1]
      const br = values[y + 1][x + 1]
      const bl = values[y + 1][x]

      const idx = (tl > level ? 8 : 0) | (tr > level ? 4 : 0) | (br > level ? 2 : 0) | (bl > level ? 1 : 0)
      if (idx === 0 || idx === 15) continue

      const top: [number, number] = [x + interp(tl, tr), y]
      const right: [number, number] = [x + 1, y + interp(tr, br)]
      const bottom: [number, number] = [x + interp(bl, br), y + 1]
      const left: [number, number] = [x, y + interp(tl, bl)]

      const add = (a: [number, number], b: [number, number]) => segments.push({ a, b })

      switch (idx) {
        case 1:
        case 14:
          add(left, bottom)
          break
        case 2:
        case 13:
          add(bottom, right)
          break
        case 3:
        case 12:
          add(left, right)
          break
        case 4:
        case 11:
          add(top, right)
          break
        case 5:
          add(left, top)
          add(bottom, right)
          break
        case 6:
        case 9:
          add(top, bottom)
          break
        case 7:
        case 8:
          add(left, top)
          break
        case 10:
          add(top, right)
          add(left, bottom)
          break
        default:
          break
      }
    }
  }

  const nx = cols - 1
  const ny = rows - 1
  return segments.map((s) => ({
    a: [s.a[0] / nx, s.a[1] / ny],
    b: [s.b[0] / nx, s.b[1] / ny],
  }))
}

export function sampleField(fn: (x: number, y: number) => number, resolution = 84) {
  const grid: number[][] = []
  for (let y = 0; y <= resolution; y++) {
    const row: number[] = []
    for (let x = 0; x <= resolution; x++) {
      row.push(fn(x / resolution, y / resolution))
    }
    grid.push(row)
  }
  return grid
}

/** Smooth analytic hill used for the contour-map teaching tool. */
export function hillHeight(u: number, v: number) {
  // u, v in 0..1; returns elevation in metres 0..~420
  const x = (u - 0.42) * 2
  const y = (v - 0.55) * 2
  const main = Math.exp(-(x * x * 1.55 + y * y * 1.15) * 2.2)
  const ridge = Math.exp(-(((x + 0.55) ** 2) * 6 + ((y + 0.1) ** 2) * 1.4)) * 0.42
  const dip = Math.exp(-(((x - 0.62) ** 2) * 9 + ((y - 0.3) ** 2) * 4)) * 0.16
  const tilt = 0.06 * (1 - v)
  return Math.round((main * 0.82 + ridge + dip * 0.4 + tilt) * 420)
}

/** Returns segments for a set of contour levels of the hill. */
export function hillContours(levels: number[], resolution = 96) {
  const field = sampleField((u, v) => hillHeight(u, v), resolution)
  return levels.map((level) => ({ level, segments: marchingSquares(field, level) }))
}

/** Shared analytic terrain for the 3D landscape and elevation labels. */
export function terrainHeight(x: number, z: number) {
  // x, z in -1..1
  const ridge = Math.exp(-Math.pow((x * 0.72 + z * 0.36 - 0.05) / 0.34, 2)) * 0.62
  const ridgeDetail = Math.sin(z * 7.2 + x * 2.4) * 0.05 * Math.exp(-Math.pow(x / 0.8, 2))
  const hills =
    Math.sin(x * 3.1 + 0.6) * Math.cos(z * 2.6 - 0.4) * 0.075 +
    Math.sin(x * 6.4 - z * 5.1) * 0.028
  const valley = -Math.exp(-Math.pow((x - 0.36 * Math.sin(z * 2.2)) / 0.19, 2)) * 0.22
  const river = -Math.exp(-Math.pow((x - 0.36 * Math.sin(z * 2.2)) / 0.055, 2)) * 0.12
  return ridge + ridgeDetail + hills + valley + river + 0.02
}

export interface TerrainLabel {
  id: string
  name: string
  x: number
  z: number
  kind: string
  detail: string
  formation: string
  significance: string
}

export const TERRAIN_LABELS: TerrainLabel[] = [
  {
    id: 'peak',
    name: 'Summit ridge',
    x: -0.05,
    z: -0.55,
    kind: 'Mountain ridge',
    detail: 'The highest ground in the model. Elevation here is exaggerated for legibility.',
    formation: 'Compression and uplift along a tectonic margin, later sculpted by frost and water.',
    significance: 'Controls local climate, drainage divides and the headwaters of river systems.',
  },
  {
    id: 'valley',
    name: 'River valley',
    x: 0.3,
    z: 0.15,
    kind: 'Valley',
    detail: 'A low, linear depression following the river channel.',
    formation: 'Water erodes downward and laterally over long periods, widening the valley floor.',
    significance: 'Concentrates water, sediment and nutrients; often the most fertile land.',
  },
  {
    id: 'plain',
    name: 'Lowland plain',
    x: 0.72,
    z: 0.62,
    kind: 'Plain',
    detail: 'Gentle, low-lying ground away from the main ridge.',
    formation: 'Long-term deposition of sediment and erosion of relief.',
    significance: 'Deep soils and easy cultivation, but vulnerable to flooding.',
  },
  {
    id: 'slope',
    name: 'Steep slope',
    x: -0.55,
    z: 0.35,
    kind: 'Hillslope',
    detail: 'A gradient that sheds water quickly.',
    formation: 'Uplift followed by mass wasting and surface erosion.',
    significance: 'Thin soils, rapid runoff and high erosion risk.',
  },
]

export function contourIntervalLabel(v: number) {
  return `${Math.round(v)} m`
}
