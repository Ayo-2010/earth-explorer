export type TextureClass =
  | 'Sand'
  | 'Loamy Sand'
  | 'Sandy Loam'
  | 'Loam'
  | 'Silt Loam'
  | 'Silt'
  | 'Sandy Clay Loam'
  | 'Clay Loam'
  | 'Silty Clay Loam'
  | 'Sandy Clay'
  | 'Silty Clay'
  | 'Clay'

export interface TextureInfo {
  name: TextureClass
  color: string
  short: string
  feel: string
  drainage: string
  fertility: string
}

export const TEXTURE_CLASSES: Record<TextureClass, TextureInfo> = {
  Sand: {
    name: 'Sand',
    color: '#D9C49B',
    short: 'Coarse, gritty, loose',
    feel: 'Gritty and loose; individual grains are visible.',
    drainage: 'Very rapid drainage; low water storage.',
    fertility: 'Low nutrient and organic matter retention.',
  },
  'Loamy Sand': {
    name: 'Loamy Sand',
    color: '#CDB183',
    short: 'Mostly coarse sand, a little silt and clay',
    feel: 'Gritty, with just enough fines to hold together slightly.',
    drainage: 'Rapid drainage.',
    fertility: 'Low to moderate.',
  },
  'Sandy Loam': {
    name: 'Sandy Loam',
    color: '#C09C6B',
    short: 'Coarse but workable',
    feel: 'Gritty with a small amount of smoothness.',
    drainage: 'Good drainage; moderate water storage.',
    fertility: 'Moderate; easy to cultivate.',
  },
  Loam: {
    name: 'Loam',
    color: '#9E8052',
    short: 'Balanced mixture of sand, silt and clay',
    feel: 'Smooth and slightly gritty, forms a stable ball.',
    drainage: 'Well drained with good retention.',
    fertility: 'Generally the most versatile for agriculture.',
  },
  'Silt Loam': {
    name: 'Silt Loam',
    color: '#B7A88E',
    short: 'Smooth, silky, flour-like',
    feel: 'Smooth and silky when dry, slightly plastic when wet.',
    drainage: 'Moderate; can crust and seal at the surface.',
    fertility: 'Moderate to high nutrient retention.',
  },
  Silt: {
    name: 'Silt',
    color: '#C9BDA6',
    short: 'Fine, smooth, floury',
    feel: 'Flour-like, smooth, easily suspended in water.',
    drainage: 'Moderate to slow; prone to surface sealing.',
    fertility: 'Moderate, but structure is easily damaged.',
  },
  'Sandy Clay Loam': {
    name: 'Sandy Clay Loam',
    color: '#A98055',
    short: 'Clay-rich but noticeably sandy',
    feel: 'Gritty and sticky at the same time.',
    drainage: 'Moderate to slow.',
    fertility: 'Good retention; can compact when wet.',
  },
  'Clay Loam': {
    name: 'Clay Loam',
    color: '#96613E',
    short: 'Heavy, sticky, clod-forming',
    feel: 'Sticky when wet, hard when dry; forms ribbons.',
    drainage: 'Slow drainage; high water retention.',
    fertility: 'High nutrient retention; aeration can be limited.',
  },
  'Silty Clay Loam': {
    name: 'Silty Clay Loam',
    color: '#A98A70',
    short: 'Smooth, heavy, silty clay',
    feel: 'Smooth and plastic; holds a strong ribbon.',
    drainage: 'Slow.',
    fertility: 'High retention, but easily compacted.',
  },
  'Sandy Clay': {
    name: 'Sandy Clay',
    color: '#8C5535',
    short: 'Heavy with coarse grains',
    feel: 'Sticky with noticeable grit.',
    drainage: 'Slow.',
    fertility: 'High retention; drainage and aeration limited.',
  },
  'Silty Clay': {
    name: 'Silty Clay',
    color: '#9C7259',
    short: 'Very smooth, very heavy',
    feel: 'Very smooth, very plastic when wet.',
    drainage: 'Very slow.',
    fertility: 'High nutrient retention; prone to waterlogging.',
  },
  Clay: {
    name: 'Clay',
    color: '#7A4A2E',
    short: 'Finest particles, highest surface area',
    feel: 'Sticky, mouldable, extremely hard when dry.',
    drainage: 'Very slow; high water retention.',
    fertility: 'High nutrient retention but poor aeration and workability.',
  },
}

/**
 * Classify a soil texture from sand / silt / clay percentages.
 * Boundaries follow the USDA textural triangle class limits.
 * Inputs should sum to ~100.
 */
export function classifySoil(sand: number, silt: number, clay: number): TextureClass {
  const s = sand
  const si = silt
  const c = clay

  if (s >= 85 && si + 1.5 * c <= 15) return 'Sand'
  if (c <= 15 && s >= 70 && si <= 30) return 'Loamy Sand'

  if (c >= 40) {
    if (si >= 40) return 'Silty Clay'
    if (s >= 45) return 'Sandy Clay'
    return 'Clay'
  }
  if (c >= 35 && s >= 45) return 'Sandy Clay'
  if (c >= 35) {
    if (si >= 40) return 'Silty Clay'
    return 'Clay'
  }
  if (c >= 27) {
    if (s <= 20) return 'Silty Clay Loam'
    if (s >= 45 && si < 28) return 'Sandy Clay Loam'
    return 'Clay Loam'
  }
  if (c >= 20) {
    if (s >= 45 && si < 28) return 'Sandy Clay Loam'
    if (s <= 20 && si >= 40) return 'Silty Clay Loam'
    return 'Clay Loam'
  }

  if (si >= 80 && c < 12) return 'Silt'
  if (si >= 50) return 'Silt Loam'

  if (c >= 7 && si >= 28 && si <= 50 && s >= 23 && s <= 52) return 'Loam'
  if (s >= 43) return 'Sandy Loam'
  if (si >= 50) return 'Silt Loam'

  // Fallbacks keep the tool functional at the triangle edges.
  if (s >= 52) return 'Sandy Loam'
  if (si >= 43) return 'Silt Loam'
  return 'Loam'
}

export function normalise(sand: number, silt: number, clay: number) {
  const total = sand + silt + clay || 1
  return {
    sand: (sand / total) * 100,
    silt: (silt / total) * 100,
    clay: (clay / total) * 100,
  }
}

/** Adjust two of three values so they sum to 100, keeping the edited value fixed. */
export function rebalance(sand: number, silt: number, clay: number, changed: 'sand' | 'silt' | 'clay') {
  const v = { sand, silt, clay }
  const fixed = Math.min(100, Math.max(0, v[changed]))
  const others = (['sand', 'silt', 'clay'] as const).filter((k) => k !== changed)
  const sumOthers = v[others[0]] + v[others[1]]
  const remainder = 100 - fixed
  if (sumOthers <= 0) {
    v[others[0]] = remainder / 2
    v[others[1]] = remainder / 2
  } else {
    v[others[0]] = (v[others[0]] / sumOthers) * remainder
    v[others[1]] = (v[others[1]] / sumOthers) * remainder
  }
  v[changed] = fixed
  return v
}

/** Map composition to barycentric SVG coordinates (clay top, sand bottom-left, silt bottom-right). */
export function trianglePoint(sand: number, silt: number, clay: number, width: number, height: number) {
  return {
    x: (width * (silt + clay / 2)) / 100,
    y: (height * (100 - clay)) / 100,
  }
}

/** Inverse mapping from a point inside the triangle to a composition. */
export function pointToComposition(x: number, y: number, width: number, height: number) {
  const clay = Math.max(0, Math.min(100, 100 - (y / height) * 100))
  const silt = Math.max(0, Math.min(100, ((x / width) * 100 - clay / 2)))
  const sand = Math.max(0, Math.min(100, 100 - clay - silt))
  const total = sand + silt + clay || 1
  return { sand: (sand / total) * 100, silt: (silt / total) * 100, clay: (clay / total) * 100 }
}

export interface FormationInputs {
  parent: 'granite' | 'basalt' | 'limestone' | 'sandstone' | 'shale' | 'loess'
  temperature: number
  rainfall: number
  organisms: number
  relief: number
  time: number
}

export interface FormationResult {
  depth: number
  texture: TextureClass
  organicMatter: number
  ph: number
  drainage: number
  development: number
  erosionRisk: number
  horizons: { code: string; label: string; thickness: number; note: string }[]
  narrative: string
  limiting: string
}

export const PARENT_MATERIALS: Record<FormationInputs['parent'], { label: string; weatherability: number; ph: number; texture: TextureClass; note: string }> = {
  granite: { label: 'Granite', weatherability: 0.55, ph: 5.6, texture: 'Sandy Loam', note: 'Coarse-grained igneous rock; weathers to sandy, quartz-rich material.' },
  basalt: { label: 'Basalt', weatherability: 0.78, ph: 6.4, texture: 'Clay Loam', note: 'Fine-grained volcanic rock; weathers quickly to clay-rich material.' },
  limestone: { label: 'Limestone', weatherability: 0.7, ph: 7.8, texture: 'Silty Clay Loam', note: 'Calcium carbonate rock; dissolves readily and buffers acidity.' },
  sandstone: { label: 'Sandstone', weatherability: 0.4, ph: 5.9, texture: 'Sandy Loam', note: 'Cemented sand; weathers slowly into coarse, free-draining material.' },
  shale: { label: 'Shale', weatherability: 0.62, ph: 6.2, texture: 'Silty Clay', note: 'Fine-grained sedimentary rock; breaks down into silty clay.' },
  loess: { label: 'Loess', weatherability: 0.72, ph: 6.8, texture: 'Silt Loam', note: 'Wind-deposited silt; deep, fertile and easily eroded when bare.' },
}

/**
 * A deliberately simplified teaching model of the five soil-forming factors.
 * It is directional, not a soil-survey prediction.
 */
export function simulateFormation(input: FormationInputs): FormationResult {
  const p = PARENT_MATERIALS[input.parent]
  const climate = (input.temperature / 100) * 0.45 + (input.rainfall / 100) * 0.55
  const time = input.time / 100
  const organisms = input.organisms / 100
  const relief = input.relief / 100

  const weathering = Math.min(1, (0.18 + climate * 0.62 + time * 0.35) * p.weatherability + 0.12)
  const erosion = Math.min(1, relief * (0.35 + input.rainfall / 200) * (1.15 - organisms * 0.7))
  const depth = Math.max(3, Math.round(8 + weathering * 115 * (1 - erosion * 0.62) * (0.55 + time * 0.6)))

  const organic = Math.max(0.4, Math.min(14, 0.6 + organisms * 7.5 * (0.4 + climate) * (1 - erosion * 0.45)))
  const ph = Math.max(4.2, Math.min(8.6, p.ph - (input.rainfall / 100) * 1.1 + (input.temperature / 100) * 0.25))
  const drainage = Math.max(
    5,
    Math.min(100, 35 + (input.rainfall / 100) * 20 + relief * 45 - (input.parent === 'basalt' || input.parent === 'shale' ? 18 : 0)),
  )
  const development = Math.min(100, Math.round((time * 0.5 + weathering * 0.35 + organisms * 0.15) * 100))

  const texture = weathering > 0.7 && p.texture === 'Sandy Loam' ? 'Loam' : p.texture
  const A = Math.max(2, Math.round(depth * (0.1 + organic / 45)))
  const B = Math.max(3, Math.round(depth * (0.28 + (1 - erosion) * 0.22)))
  const C = Math.max(2, depth - A - B)

  const horizons = [
    { code: 'O', label: 'Organic', thickness: Math.max(1, Math.round(organic * 0.7)), note: 'Litter and decomposing organic matter at the surface.' },
    { code: 'A', label: 'Topsoil', thickness: A, note: 'Mineral soil mixed with humus; the zone of most biological activity.' },
    { code: 'E', label: 'Eluviated', thickness: Math.round(depth * 0.08), note: 'Present where rainfall leaches clay and iron downward.' },
    { code: 'B', label: 'Subsoil', thickness: B, note: 'Accumulation of clay, iron or aluminium moved down the profile.' },
    { code: 'C', label: 'Parent material', thickness: C, note: 'Weathered rock or sediment; little biological activity.' },
    { code: 'R', label: 'Bedrock', thickness: 0, note: 'Consolidated rock beneath the solum.' },
  ]

  let narrative = ''
  if (development < 25) narrative = 'This is a young, weakly developed soil. Horizons are faint and the profile still closely resembles its parent material.'
  else if (development < 55) narrative = 'A moderately developed soil. Horizon boundaries are becoming clear, and biological mixing is beginning to reorganise the profile.'
  else narrative = 'A strongly developed soil. Weathering, leaching and biological activity have produced distinct horizons and a well-expressed profile.'

  if (input.rainfall > 70) narrative += ' High rainfall increases leaching, which can push the profile toward acidity and move clay and iron into the subsoil.'
  if (input.rainfall < 30 && input.temperature > 60) narrative += ' Dry, warm conditions limit weathering and organic accumulation, and can favour salt accumulation.'
  if (relief > 65) narrative += ' Steep relief encourages runoff and erosion, which tends to keep soils thinner.'
  if (organisms > 70) narrative += ' Abundant organisms and vegetation build organic matter and stabilise aggregates.'

  let limiting = 'No single dominant limitation at these settings.'
  if (erosion > 0.6) limiting = 'Erosion risk is high: steep slopes and sparse cover leave little protection for the surface.'
  else if (input.rainfall < 25) limiting = 'Moisture is limiting; biological activity and weathering are both constrained.'
  else if (input.rainfall > 80 && drainage < 40) limiting = 'Waterlogging and leaching are likely; aeration may limit root growth.'
  else if (organic < 2) limiting = 'Organic matter is low, weakening structure and nutrient supply.'

  return {
    depth,
    texture,
    organicMatter: Math.round(organic * 10) / 10,
    ph: Math.round(ph * 10) / 10,
    drainage: Math.round(drainage),
    development,
    erosionRisk: Math.round(erosion * 100),
    horizons,
    narrative,
    limiting,
  }
}
