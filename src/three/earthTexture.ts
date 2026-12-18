import * as THREE from 'three'
import { seededRandom } from '@/lib/utils'

type Poly = number[] // flat lon,lat pairs

const NORTH_AMERICA: Poly = [
  -168, 66, -164, 70, -156, 71, -148, 70, -140, 70, -132, 69, -124, 70, -116, 69, -108, 68,
  -100, 70, -94, 72, -86, 73, -80, 73, -74, 72, -68, 70, -64, 66, -60, 60, -56, 52, -60, 47,
  -66, 45, -70, 42, -74, 40, -76, 35, -81, 31, -80, 26, -82, 25, -84, 30, -89, 29, -94, 29,
  -97, 26, -97, 22, -92, 18, -88, 16, -84, 10, -78, 8, -80, 7, -85, 13, -90, 16, -95, 16,
  -101, 17, -105, 20, -110, 23, -114, 28, -117, 32, -121, 35, -124, 40, -124, 46, -125, 50,
  -131, 54, -137, 58, -144, 60, -150, 59, -158, 56, -164, 59,
]

const GREENLAND: Poly = [
  -45, 60, -52, 62, -56, 67, -58, 72, -54, 78, -46, 82, -36, 83, -25, 81, -19, 76, -22, 70,
  -30, 66, -38, 63,
]

const SOUTH_AMERICA: Poly = [
  -81, 8, -77, 10, -72, 12, -66, 11, -61, 9, -56, 6, -52, 4, -49, 0, -44, -2, -38, -4, -35, -7,
  -37, -11, -39, -16, -39, -22, -45, -24, -49, -27, -53, -32, -57, -36, -59, -39, -62, -41,
  -64, -45, -66, -48, -68, -52, -71, -55, -74, -53, -75, -48, -74, -43, -73, -38, -71, -33,
  -70, -27, -70, -20, -72, -15, -76, -12, -79, -6, -81, -2, -80, 3,
]

const AFRICA: Poly = [
  -17, 15, -17, 21, -13, 27, -7, 32, 0, 35, 9, 37, 17, 36, 24, 32, 31, 31, 34, 27, 35, 22, 38, 17,
  43, 12, 48, 12, 51, 11, 49, 5, 43, 0, 41, -6, 40, -11, 38, -17, 35, -23, 33, -28, 29, -32,
  25, -34, 19, -35, 15, -29, 12, -22, 11, -15, 9, -7, 9, 0, 5, 4, -1, 5, -7, 4, -12, 7, -16, 11,
]

const EURASIA: Poly = [
  -10, 36, -9, 41, -2, 43, -1, 46, -4, 48, 1, 50, 4, 52, 7, 53, 8, 56, 11, 58, 10, 63, 14, 67,
  20, 70, 26, 71, 32, 70, 40, 68, 50, 69, 60, 71, 70, 73, 80, 74, 90, 76, 100, 77, 110, 76,
  120, 74, 130, 72, 140, 71, 150, 70, 160, 69, 170, 67, 179, 66, 179, 62, 172, 60, 166, 58,
  160, 55, 157, 52, 153, 48, 146, 45, 142, 44, 138, 41, 133, 38, 128, 35, 123, 31, 120, 27,
  117, 23, 112, 21, 109, 17, 107, 12, 106, 6, 104, 1, 101, 3, 99, 8, 97, 14, 95, 17, 92, 21,
  88, 22, 85, 20, 80, 15, 78, 9, 75, 8, 72, 18, 68, 23, 63, 25, 58, 23, 54, 18, 50, 15, 45, 13,
  43, 11, 39, 13, 36, 17, 35, 22, 35, 28, 36, 32, 35, 36, 30, 36, 26, 38, 23, 38, 20, 40, 16, 40,
  13, 38, 12, 44, 7, 44, 3, 43, -1, 37,
]

const AUSTRALIA: Poly = [
  113, -22, 115, -34, 121, -34, 129, -32, 135, -35, 140, -38, 147, -38, 151, -33, 153, -28,
  152, -24, 146, -19, 143, -12, 137, -12, 132, -11, 129, -15, 124, -16, 118, -20,
]

const ANTARCTICA: Poly = [
  -180, -72, -160, -75, -140, -74, -120, -73, -100, -74, -80, -72, -60, -68, -40, -70, -20, -72,
  0, -70, 20, -69, 40, -68, 60, -67, 80, -67, 100, -66, 120, -66, 140, -67, 160, -72, 180, -74,
  180, -90, -180, -90,
]

const ISLANDS: Poly[] = [
  [-5, 50, -6, 54, -4, 58, -2, 58, 0, 54, 1, 51, -3, 50],
  [-10, 52, -10, 55, -6, 55, -6, 52],
  [-24, 64, -22, 66, -14, 66, -13, 64, -18, 63],
  [43, -12, 50, -15, 50, -25, 45, -25, 43, -20],
  [130, 31, 135, 34, 140, 38, 145, 44, 143, 45, 138, 37, 133, 33],
  [166, -46, 172, -43, 175, -40, 178, -37, 176, -40, 173, -43, 169, -45],
  [95, 5, 99, 3, 106, -6, 103, -5, 97, 1],
  [105, -6, 114, -8, 114, -9, 105, -7],
  [109, 2, 117, 4, 119, -1, 116, -4, 110, -3],
  [131, -1, 141, -3, 150, -9, 147, -10, 138, -8, 131, -2],
  [120, 18, 124, 18, 126, 10, 122, 6, 120, 12],
  [-84, 22, -75, 20, -74, 20, -82, 23],
  [80, 9, 82, 7, 81, 6, 80, 8],
  [11, 77, 20, 78, 20, 80, 12, 80],
  [51, -47, 56, -47, 55, -50, 51, -50],
]

const LAND: Poly[] = [NORTH_AMERICA, GREENLAND, SOUTH_AMERICA, AFRICA, EURASIA, AUSTRALIA, ANTARCTICA, ...ISLANDS]

const HOLES: Poly[] = [
  [28, 41, 34, 42, 40, 43, 41, 45, 38, 47, 32, 47, 29, 45],
  [47, 37, 52, 40, 54, 45, 51, 47, 48, 45, 47, 41],
  [48, 30, 56, 26, 57, 24, 50, 29],
  [10, 55, 20, 56, 26, 60, 22, 65, 18, 63, 16, 57, 12, 55],
  [-95, 63, -80, 63, -78, 58, -85, 55, -92, 57],
  [-92, 47, -84, 46, -78, 44, -76, 43, -83, 42, -88, 44],
  [33, 29, 35, 28, 43, 12, 42, 15, 37, 24, 34, 28],
]

function project(lon: number, lat: number, w: number, h: number): [number, number] {
  return [((lon + 180) / 360) * w, ((90 - lat) / 180) * h]
}

function drawPoly(ctx: CanvasRenderingContext2D, poly: Poly, w: number, h: number) {
  ctx.beginPath()
  for (let i = 0; i < poly.length; i += 2) {
    const [x, y] = project(poly[i], poly[i + 1], w, h)
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.closePath()
}

function paintLand(w: number, h: number) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')!
  const rnd = seededRandom(20240517)

  ctx.fillStyle = '#fff'
  for (const poly of LAND) {
    drawPoly(ctx, poly, w, h)
    ctx.fill()
  }
  ctx.globalCompositeOperation = 'destination-out'
  for (const poly of HOLES) {
    drawPoly(ctx, poly, w, h)
    ctx.fill()
  }
  ctx.globalCompositeOperation = 'source-atop'

  // Base vegetation gradient by latitude.
  const grad = ctx.createLinearGradient(0, 0, 0, h)
  grad.addColorStop(0, '#7c8570')
  grad.addColorStop(0.16, '#5a7052')
  grad.addColorStop(0.36, '#55744c')
  grad.addColorStop(0.5, '#3f7048')
  grad.addColorStop(0.64, '#527048')
  grad.addColorStop(0.8, '#6a7850')
  grad.addColorStop(1, '#8b917c')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, w, h)

  // Arid regions.
  const desert = (lon: number, lat: number, rx: number, ry: number, alpha = 0.85) => {
    const [x, y] = project(lon, lat, w, h)
    const g = ctx.createRadialGradient(x, y, 0, x, y, Math.max(rx, ry) * (w / 360))
    g.addColorStop(0, `rgba(206,178,128,${alpha})`)
    g.addColorStop(0.55, `rgba(190,160,112,${alpha * 0.7})`)
    g.addColorStop(1, 'rgba(190,160,112,0)')
    ctx.fillStyle = g
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(1, ry / rx)
    ctx.beginPath()
    ctx.arc(0, 0, rx * (w / 360), 0, Math.PI * 2)
    ctx.restore()
    ctx.fill()
  }

  desert(12, 23, 32, 12, 0.95) // Sahara
  desert(45, 22, 18, 10, 0.9) // Arabia
  desert(132, -25, 16, 9, 0.8) // Australia interior
  desert(78, 42, 26, 9, 0.6) // Central Asia
  desert(-110, 33, 12, 7, 0.55) // South-west USA
  desert(-69, -23, 5, 8, 0.7) // Atacama
  desert(21, -23, 8, 6, 0.5) // Kalahari
  desert(-5, 18, 18, 5, 0.5) // Sahel

  // Tropical forest belt.
  const trop = ctx.createLinearGradient(0, h * 0.42, 0, h * 0.62)
  trop.addColorStop(0, 'rgba(26,74,42,0)')
  trop.addColorStop(0.5, 'rgba(26,74,42,0.5)')
  trop.addColorStop(1, 'rgba(26,74,42,0)')
  ctx.fillStyle = trop
  ctx.fillRect(0, 0, w, h)

  // Boreal darkening.
  const boreal = ctx.createLinearGradient(0, h * 0.08, 0, h * 0.34)
  boreal.addColorStop(0, 'rgba(38,62,48,0.55)')
  boreal.addColorStop(1, 'rgba(38,62,48,0)')
  ctx.fillStyle = boreal
  ctx.fillRect(0, 0, w, h)

  // Mountain shading: soft grey-brown patches.
  const ranges: [number, number, number, number][] = [
    [-70, -20, 4, 26], // Andes
    [-115, 45, 6, 10], // Rockies
    [85, 32, 20, 6], // Himalaya
    [10, 46, 8, 4], // Alps
    [40, 60, 30, 6], // Urals/Siberia
    [145, -37, 3, 4], // Australian Alps
  ]
  for (const [lon, lat, rx, ry] of ranges) {
    const [x, y] = project(lon, lat, w, h)
    const g = ctx.createRadialGradient(x, y, 0, x, y, rx * (w / 360))
    g.addColorStop(0, 'rgba(112,98,78,0.6)')
    g.addColorStop(1, 'rgba(112,98,78,0)')
    ctx.fillStyle = g
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(1, ry / rx)
    ctx.beginPath()
    ctx.arc(0, 0, rx * (w / 360), 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }

  // Fine texture.
  for (let i = 0; i < 26000; i++) {
    const x = rnd() * w
    const y = rnd() * h
    const a = rnd() * 0.09
    ctx.fillStyle = rnd() > 0.5 ? `rgba(255,255,240,${a})` : `rgba(18,36,24,${a})`
    ctx.fillRect(x, y, 1.2, 1.2)
  }

  // Ice caps.
  const ice = (lon1: number, lat1: number, lon2: number, lat2: number, soft: number) => {
    const [x1, y1] = project(lon1, lat1, w, h)
    const [x2, y2] = project(lon2, lat2, w, h)
    const g = ctx.createLinearGradient(0, y1, 0, y2)
    g.addColorStop(0, 'rgba(246,248,244,0.98)')
    g.addColorStop(soft, 'rgba(240,244,240,0.85)')
    g.addColorStop(1, 'rgba(240,244,240,0)')
    ctx.fillStyle = g
    ctx.fillRect(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1))
  }
  ice(-180, -63, 180, -78, 0.35)
  ice(-58, 66, -20, 76, 0.4)
  ice(-58, 76, -20, 84, 0.1)

  return c
}

function paintOcean(w: number, h: number) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')!
  const rnd = seededRandom(991)

  const grad = ctx.createLinearGradient(0, 0, 0, h)
  grad.addColorStop(0, '#123c4e')
  grad.addColorStop(0.2, '#1b4d62')
  grad.addColorStop(0.5, '#225d74')
  grad.addColorStop(0.8, '#1a4a60')
  grad.addColorStop(1, '#103646')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, w, h)

  // Bathymetric variation.
  for (let i = 0; i < 90; i++) {
    const x = rnd() * w
    const y = rnd() * h
    const r = (0.03 + rnd() * 0.12) * w
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    const light = rnd() > 0.5
    g.addColorStop(0, light ? 'rgba(72,132,150,0.14)' : 'rgba(6,34,46,0.18)')
    g.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }

  // Polar sea ice.
  const top = ctx.createLinearGradient(0, 0, 0, h * 0.1)
  top.addColorStop(0, 'rgba(232,240,238,0.92)')
  top.addColorStop(0.55, 'rgba(232,240,238,0.35)')
  top.addColorStop(1, 'rgba(232,240,238,0)')
  ctx.fillStyle = top
  ctx.fillRect(0, 0, w, h * 0.1)

  const bottom = ctx.createLinearGradient(0, h, 0, h * 0.84)
  bottom.addColorStop(0, 'rgba(238,244,242,0.98)')
  bottom.addColorStop(0.6, 'rgba(238,244,242,0.75)')
  bottom.addColorStop(1, 'rgba(238,244,242,0)')
  ctx.fillStyle = bottom
  ctx.fillRect(0, h * 0.84, w, h * 0.16)

  // Fine surface texture.
  for (let i = 0; i < 9000; i++) {
    const x = rnd() * w
    const y = rnd() * h
    ctx.fillStyle = `rgba(200,228,235,${rnd() * 0.05})`
    ctx.fillRect(x, y, 1, 1)
  }

  return c
}

function paintMask(w: number, h: number) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')!
  ctx.fillStyle = '#1c1c1c'
  ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = '#e8e8e8'
  for (const poly of LAND) {
    drawPoly(ctx, poly, w, h)
    ctx.fill()
  }
  ctx.globalCompositeOperation = 'destination-out'
  for (const poly of HOLES) {
    drawPoly(ctx, poly, w, h)
    ctx.fill()
  }
  return c
}

function paintClouds(w: number, h: number) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')!
  const rnd = seededRandom(424242)
  ctx.clearRect(0, 0, w, h)

  const blob = (x: number, y: number, r: number, a: number, stretch: number) => {
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r)
    g.addColorStop(0, `rgba(255,255,255,${a})`)
    g.addColorStop(0.5, `rgba(255,255,255,${a * 0.55})`)
    g.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(stretch, 1)
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(0, 0, r, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }

  // Cloud bands: ITCZ, mid-latitudes, polar.
  const bands = [
    { lat: 0, spread: 14, count: 150 },
    { lat: 8, spread: 10, count: 90 },
    { lat: -6, spread: 10, count: 80 },
    { lat: 48, spread: 16, count: 130 },
    { lat: -50, spread: 18, count: 140 },
    { lat: 68, spread: 12, count: 70 },
    { lat: -70, spread: 10, count: 60 },
  ]
  for (const band of bands) {
    for (let i = 0; i < band.count; i++) {
      const lon = rnd() * 360 - 180
      const lat = band.lat + (rnd() - 0.5) * band.spread * 2
      const [x, y] = project(lon, lat, w, h)
      const r = (0.008 + rnd() * 0.028) * w
      blob(x, y, r, 0.16 + rnd() * 0.28, 1.6 + rnd() * 2.2)
    }
  }
  // Sparse high clouds.
  for (let i = 0; i < 120; i++) {
    const lon = rnd() * 360 - 180
    const lat = rnd() * 140 - 70
    const [x, y] = project(lon, lat, w, h)
    blob(x, y, (0.004 + rnd() * 0.014) * w, 0.1 + rnd() * 0.18, 2 + rnd() * 3)
  }
  return c
}

export interface EarthAssets {
  color: THREE.CanvasTexture
  bump: THREE.CanvasTexture
  roughness: THREE.CanvasTexture
  clouds: THREE.CanvasTexture
  landPoints: THREE.Vector3[]
}

let cached: EarthAssets | null = null

export function createEarthAssets(): EarthAssets {
  if (cached) return cached
  const W = 2048
  const H = 1024
  const ocean = paintOcean(W, H)
  const land = paintLand(W, H)
  const main = document.createElement('canvas')
  main.width = W
  main.height = H
  const ctx = main.getContext('2d')!
  ctx.drawImage(ocean, 0, 0)
  ctx.drawImage(land, 0, 0)

  // Coastline definition.
  ctx.save()
  ctx.strokeStyle = 'rgba(228,214,180,0.32)'
  ctx.lineWidth = 1.4
  for (const poly of [...LAND, ...HOLES]) {
    drawPoly(ctx, poly, W, H)
    ctx.stroke()
  }
  ctx.restore()

  // Soft ocean sheen at low latitudes.
  const sheen = ctx.createLinearGradient(0, H * 0.3, 0, H * 0.7)
  sheen.addColorStop(0, 'rgba(157,199,216,0)')
  sheen.addColorStop(0.5, 'rgba(157,199,216,0.06)')
  sheen.addColorStop(1, 'rgba(157,199,216,0)')
  ctx.fillStyle = sheen
  ctx.fillRect(0, 0, W, H)

  const color = new THREE.CanvasTexture(main)
  color.colorSpace = THREE.SRGBColorSpace
  color.anisotropy = 8
  color.wrapS = THREE.RepeatWrapping

  const mask = paintMask(1024, 512)
  const bump = new THREE.CanvasTexture(mask)
  bump.wrapS = THREE.RepeatWrapping

  const roughCanvas = document.createElement('canvas')
  roughCanvas.width = 1024
  roughCanvas.height = 512
  const rctx = roughCanvas.getContext('2d')!
  rctx.fillStyle = '#3a3a3a'
  rctx.fillRect(0, 0, 1024, 512)
  rctx.drawImage(mask, 0, 0)
  rctx.globalCompositeOperation = 'multiply'
  rctx.fillStyle = 'rgba(220,220,220,0.9)'
  rctx.fillRect(0, 0, 1024, 512)
  const roughness = new THREE.CanvasTexture(roughCanvas)
  roughness.wrapS = THREE.RepeatWrapping

  const clouds = new THREE.CanvasTexture(paintClouds(1024, 512))
  clouds.wrapS = THREE.RepeatWrapping

  // Sample land points for the biosphere layer.
  const sampleCanvas = document.createElement('canvas')
  sampleCanvas.width = 512
  sampleCanvas.height = 256
  const sctx = sampleCanvas.getContext('2d')!
  sctx.fillStyle = '#000'
  sctx.fillRect(0, 0, 512, 256)
  sctx.fillStyle = '#fff'
  for (const poly of LAND) {
    drawPoly(sctx, poly, 512, 256)
    sctx.fill()
  }
  sctx.globalCompositeOperation = 'destination-out'
  for (const poly of HOLES) {
    drawPoly(sctx, poly, 512, 256)
    sctx.fill()
  }
  const data = sctx.getImageData(0, 0, 512, 256).data
  const rnd = seededRandom(77)
  const landPoints: THREE.Vector3[] = []
  let attempts = 0
  while (landPoints.length < 260 && attempts < 8000) {
    attempts++
    const x = Math.floor(rnd() * 512)
    const y = Math.floor(rnd() * 256)
    const idx = (y * 512 + x) * 4
    if (data[idx] > 120) {
      const lon = (x / 512) * 360 - 180
      const lat = 90 - (y / 256) * 180
      const phi = (90 - lat) * (Math.PI / 180)
      const theta = (lon + 180) * (Math.PI / 180)
      const r = 1.006
      landPoints.push(
        new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta)),
      )
    }
  }

  cached = { color, bump, roughness, clouds, landPoints }
  return cached
}

let starTexture: THREE.CanvasTexture | null = null
export function getStarTexture() {
  if (starTexture) return starTexture
  const c = document.createElement('canvas')
  c.width = 64
  c.height = 64
  const ctx = c.getContext('2d')!
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.35, 'rgba(255,255,255,0.7)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 64, 64)
  starTexture = new THREE.CanvasTexture(c)
  return starTexture
}
