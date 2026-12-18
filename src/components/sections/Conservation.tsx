import { useRef, useState, type ComponentType, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Footprints,
  Layers,
  Leaf,
  MoveHorizontal,
  RefreshCw,
  ShieldCheck,
  Sprout,
  Trees,
  Waves,
  Wheat,
} from 'lucide-react'
import { CONSERVATION, DEGRADATION } from '@/data/soil'
import { QUIZZES } from '@/data/quizzes'
import { SectionHeader } from '@/components/ui/Layout'
import { Quiz } from '@/components/ui/Quiz'
import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/lib/utils'

/* ------------------------------------------------------------------ */
/* Geometry shared by both futures of the hillside                     */
/* ------------------------------------------------------------------ */

const W = 1200
const H = 560

const GOOD_SURFACE =
  'M0 150 L150 150 L170 186 L330 186 L350 226 L510 226 L530 268 L680 268 L700 310 L840 310 L860 348 C 930 386 1000 436 1080 452 L1200 452'
const GOOD_TERRAIN = `${GOOD_SURFACE} L1200 560 L0 560 Z`

const BAD_SURFACE =
  'M0 150 C 150 160 280 212 420 258 S 680 336 840 390 S 1000 442 1080 452 L1200 452'
const BAD_TERRAIN = `${BAD_SURFACE} L1200 560 L0 560 Z`

const BENCHES = [
  { x1: 4, x2: 148, y: 150 },
  { x1: 172, x2: 328, y: 186 },
  { x1: 352, x2: 508, y: 226 },
  { x1: 532, x2: 678, y: 268 },
  { x1: 702, x2: 838, y: 310 },
]

const RISERS = [
  'M150 150 L170 186',
  'M330 186 L350 226',
  'M510 226 L530 268',
  'M680 268 L700 310',
  'M840 310 L860 348',
]

/** Rills cut into the bare slope: [start x, start y, control dx, control dy, end dx, end dy] */
const RILLS = [
  { x: 104, y: 152, d: 'q 24 26 42 70' },
  { x: 286, y: 214, d: 'q 26 22 42 56' },
  { x: 478, y: 288, d: 'q 26 18 42 50' },
  { x: 652, y: 334, d: 'q 24 18 38 42' },
  { x: 806, y: 376, d: 'q 22 14 34 36' },
  { x: 934, y: 418, d: 'q 18 10 28 26' },
]

const RIVER_GOOD =
  'M892 452 C 970 452 1060 452 1200 452 L1200 478 C 1080 480 970 472 892 462 Z'
const RIVER_BAD =
  'M892 452 C 970 452 1060 452 1200 452 L1200 478 C 1080 480 970 472 892 462 Z'

function Tree({ x, y, s = 1, tone = '#456B4D' }: { x: number; y: number; s?: number; tone?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="1" rx="16" ry="3.5" fill="#102A24" opacity="0.18" />
      <rect x="-3.2" y="-36" width="6.4" height="36" rx="1.6" fill="#5B4632" />
      <path d="M0 -28 l9 -8 M0 -22 l-8 -6" stroke="#5B4632" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <circle cx="-14" cy="-42" r="17" fill="#3D5F45" />
      <circle cx="14" cy="-44" r="16" fill="#55795A" />
      <circle cx="0" cy="-56" r="23" fill={tone} />
      <circle cx="-7" cy="-64" r="11" fill="#7C9E78" opacity="0.55" />
    </g>
  )
}

function Bush({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="-7" cy="-7" r="8" fill="#456B4D" />
      <circle cx="6" cy="-8" r="9" fill="#55795A" />
      <circle cx="0" cy="-13" r="8" fill="#6E9370" />
    </g>
  )
}

function Stump({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0" rx="14" ry="3.2" fill="#102A24" opacity="0.16" />
      <path d="M-7 0 L-5 -24 L-12 -34 L-7 -33 L-3 -26 L2 -40 L6 -27 L12 -36 L9 -24 L10 0 Z" fill="#6E563F" />
      <path d="M-5 -24 L-12 -34 M2 -40 L6 -27" stroke="#4E3B2A" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <ellipse cx="1.5" cy="0" rx="8.5" ry="2" fill="#8C7054" />
    </g>
  )
}

/* ------------------------------------------------------------------ */
/* Interactive: same hill, two futures                                 */
/* ------------------------------------------------------------------ */

function Comparison() {
  const [pos, setPos] = useState(50)
  const dragging = useRef(false)
  const svgRef = useRef<SVGSVGElement>(null)

  const setFromClientX = (clientX: number) => {
    const rect = svgRef.current?.getBoundingClientRect()
    if (!rect || rect.width === 0) return
    const raw = ((clientX - rect.left) / rect.width) * 100
    setPos(Math.min(100, Math.max(0, Math.round(raw))))
  }

  const onPointerDown = (e: ReactPointerEvent<SVGSVGElement>) => {
    dragging.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    setFromClientX(e.clientX)
  }

  const onKeyDown = (e: ReactKeyboardEvent<SVGGElement>) => {
    const step = e.shiftKey ? 15 : 4
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') setPos((p) => Math.max(0, p - step))
    else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') setPos((p) => Math.min(100, p + step))
    else if (e.key === 'Home') setPos(0)
    else if (e.key === 'End') setPos(100)
    else if (e.key === 'PageDown') setPos((p) => Math.max(0, p - 15))
    else if (e.key === 'PageUp') setPos((p) => Math.min(100, p + 15))
    else return
    e.preventDefault()
  }

  const clipW = (pos / 100) * W
  const handleX = Math.min(W - 24, Math.max(24, clipW))
  const bareOpacity = Math.min(1, pos / 14)
  const goodOpacity = Math.min(1, (100 - pos) / 14)
  const state = pos <= 12 ? 'Bare, eroded slope' : pos >= 88 ? 'Protected, terraced slope' : `${pos}% protected · ${100 - pos}% degraded`

  return (
    <div className="border border-ink/15 bg-white/45">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ink/12 px-5 py-4 sm:px-7">
        <div>
          <div className="label text-soil">Interactive · erosion &amp; cover</div>
          <h3 className="mt-1.5 text-[22px] leading-tight sm:text-[26px]">Same hill. Two futures.</h3>
        </div>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Comparison view">
          {[
            { label: 'Bare slope', value: 0, active: pos <= 12 },
            { label: 'Split view', value: 50, active: pos > 12 && pos < 88 && Math.abs(pos - 50) <= 12 },
            { label: 'Protected', value: 100, active: pos >= 88 },
          ].map((b) => (
            <button
              key={b.label}
              type="button"
              onClick={() => setPos(b.value)}
              aria-pressed={b.active}
              className={cn(
                'rounded-full border px-3.5 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] transition-colors',
                b.active
                  ? 'border-forest bg-forest text-cream'
                  : 'border-ink/20 text-ink/55 hover:border-ink/45 hover:text-ink',
              )}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3 sm:p-6">
        <div className="relative overflow-hidden border border-ink/12" style={{ aspectRatio: `${W} / ${H}` }}>
          <svg
            ref={svgRef}
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="xMidYMid slice"
            className="block h-full w-full touch-none select-none"
            onPointerDown={onPointerDown}
            onPointerMove={(e) => {
              if (dragging.current) setFromClientX(e.clientX)
            }}
            onPointerUp={() => {
              dragging.current = false
            }}
            onPointerCancel={() => {
              dragging.current = false
            }}
          >
            <defs>
              <linearGradient id="cv-sky-good" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#DCE8EA" />
                <stop offset="46%" stopColor="#F1EEE2" />
                <stop offset="100%" stopColor="#F3E3C8" />
              </linearGradient>
              <linearGradient id="cv-sky-bad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C9A26E" />
                <stop offset="55%" stopColor="#D8B889" />
                <stop offset="100%" stopColor="#C79C68" />
              </linearGradient>
              <linearGradient id="cv-ground-good" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9A7C5C" />
                <stop offset="55%" stopColor="#7C6046" />
                <stop offset="100%" stopColor="#5C4532" />
              </linearGradient>
              <linearGradient id="cv-ground-bad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#B7A17F" />
                <stop offset="55%" stopColor="#9C8564" />
                <stop offset="100%" stopColor="#7E6A50" />
              </linearGradient>
              <linearGradient id="cv-water-good" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#A9D2E0" />
                <stop offset="55%" stopColor="#5E93AC" />
                <stop offset="100%" stopColor="#315F79" />
              </linearGradient>
              <linearGradient id="cv-water-bad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C29A66" />
                <stop offset="55%" stopColor="#9A7448" />
                <stop offset="100%" stopColor="#6F5233" />
              </linearGradient>
              <radialGradient id="cv-sun-good" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FBEBC6" />
                <stop offset="55%" stopColor="#F4D9A0" />
                <stop offset="100%" stopColor="#E9B978" />
              </radialGradient>
              <clipPath id="cv-clip-good">
                <path d={GOOD_TERRAIN} />
              </clipPath>
              <clipPath id="cv-clip-bad">
                <path d={BAD_TERRAIN} />
              </clipPath>
              <clipPath id="cv-clip-reveal">
                <rect x="0" y="0" width={clipW} height={H} />
              </clipPath>
              <pattern id="cv-speck" width="34" height="34" patternUnits="userSpaceOnUse">
                <circle cx="6" cy="9" r="1.3" fill="#F4F0E7" opacity="0.2" />
                <circle cx="22" cy="24" r="1.7" fill="#102A24" opacity="0.22" />
                <circle cx="14" cy="30" r="0.9" fill="#F4F0E7" opacity="0.14" />
              </pattern>
            </defs>

            {/* ============ PROTECTED FUTURE (base layer) ============ */}
            <g>
              <rect width={W} height={H} fill="url(#cv-sky-good)" />
              <circle cx="1010" cy="104" r="86" fill="#F8E4B8" opacity="0.4" />
              <circle cx="1010" cy="104" r="42" fill="url(#cv-sun-good)" />
              {/* soft clouds */}
              <g fill="#FFFFFF" opacity="0.72">
                <ellipse cx="770" cy="84" rx="56" ry="13" />
                <ellipse cx="812" cy="72" rx="34" ry="12" />
                <ellipse cx="736" cy="74" rx="26" ry="9" />
                <ellipse cx="300" cy="66" rx="44" ry="10" />
                <ellipse cx="334" cy="57" rx="24" ry="8" />
                <ellipse cx="930" cy="168" rx="38" ry="7" opacity="0.6" />
              </g>

              {/* distant ridgelines */}
              <path
                d="M360 306 C 480 264 560 290 660 282 S 820 302 920 298 S 1080 318 1200 322 L1200 470 L360 470 Z"
                fill="#9FB08A"
                opacity="0.6"
              />
              <path
                d="M560 330 C 660 300 740 314 840 318 S 1000 328 1200 342 L1200 470 L560 470 Z"
                fill="#B6C3A0"
                opacity="0.6"
              />

              {/* terraced ground body */}
              <path d={GOOD_TERRAIN} fill="url(#cv-ground-good)" />
              <g clipPath="url(#cv-clip-good)">
                <path d={GOOD_SURFACE} fill="none" stroke="#947656" strokeWidth="132" strokeLinejoin="round" />
                <path d={GOOD_SURFACE} fill="none" stroke="#3F2B1B" strokeWidth="54" strokeLinejoin="round" />
                <path d={GOOD_SURFACE} fill="none" stroke="#56391F" strokeWidth="22" strokeLinejoin="round" />
                <path d={GOOD_SURFACE} fill="none" stroke="url(#cv-speck)" strokeWidth="160" strokeLinejoin="round" />
                {/* bedrock strata */}
                <g fill="none" stroke="#102A24" strokeOpacity="0.16">
                  <path d="M0 522 C 200 510 420 532 640 522 S 1000 508 1200 522" />
                  <path d="M0 544 C 240 532 460 550 700 542 S 1040 530 1200 542" strokeOpacity="0.12" />
                </g>
                {/* deep-root hints */}
                <g stroke="#2A1C12" strokeOpacity="0.5" strokeWidth="1.6" fill="none" strokeLinecap="round">
                  <path d="M64 158 C 70 176 62 190 70 206" />
                  <path d="M252 194 C 258 212 250 222 256 238" />
                  <path d="M446 234 C 452 250 444 262 450 276" />
                  <path d="M1088 462 C 1084 482 1094 492 1088 512" />
                  <path d="M1150 462 C 1156 484 1146 496 1152 516" />
                </g>
              </g>

              {/* grass and crop rows along the terraces */}
              <path d={GOOD_SURFACE} fill="none" stroke="#7E9A63" strokeWidth="5" strokeLinejoin="round" />
              <path d="M860 348 C 930 386 1000 436 1080 452" fill="none" stroke="#6F8C55" strokeWidth="12" opacity="0.55" />

              {BENCHES.map((b) => {
                const xs: number[] = []
                for (let x = b.x1 + 10; x < b.x2 - 6; x += 18) xs.push(x)
                return (
                  <g key={b.y}>
                    <line x1={b.x1 + 4} y1={b.y - 3} x2={b.x2 - 4} y2={b.y - 3} stroke="#4E7347" strokeWidth="2.2" opacity="0.8" />
                    {xs.map((x) => (
                      <g key={x} fill="none" strokeLinecap="round" strokeWidth="1.7">
                        <path d={`M${x} ${b.y - 2} l-2.5 -9`} stroke="#5F8A52" />
                        <path d={`M${x} ${b.y - 2} l0.5 -12`} stroke="#7FA35F" />
                        <path d={`M${x} ${b.y - 2} l4 -8`} stroke="#4E7A48" />
                      </g>
                    ))}
                  </g>
                )
              })}

              {/* terrace risers: stone walls */}
              {RISERS.map((d) => (
                <g key={d} fill="none" strokeLinecap="round">
                  <path d={d} stroke="#8E7860" strokeWidth="9" />
                  <path d={d} stroke="#C9B79D" strokeWidth="5" strokeDasharray="7 5" />
                </g>
              ))}

              {/* meadow grasses */}
              {Array.from({ length: 22 }).map((_, i) => {
                const x = 880 + i * 14.5
                const t = (x - 860) / (1080 - 860)
                const y = 348 + (t < 1 ? Math.pow(t, 1.5) * 96 : 96) + (x > 1080 ? 4 : 0)
                return (
                  <g key={i} fill="none" strokeLinecap="round" strokeWidth="1.6" opacity="0.85">
                    <path d={`M${x} ${y} l-2 -8`} stroke="#5F8A52" />
                    <path d={`M${x} ${y} l1 -10`} stroke="#7FA35F" />
                  </g>
                )
              })}

              {/* clear river */}
              <path d={RIVER_GOOD} fill="url(#cv-water-good)" />
              <g fill="none" stroke="#F4F0E7" strokeLinecap="round" opacity="0.7">
                <path d="M930 461 h64" strokeWidth="1.8" />
                <path d="M1046 467 h86" strokeWidth="1.8" />
                <path d="M1104 458 h46" strokeWidth="1.4" opacity="0.7" />
                <path d="M980 470 h34" strokeWidth="1.2" opacity="0.5" />
              </g>

              {/* trees and shrubs */}
              <Tree x={46} y={150} s={1.15} />
              <Tree x={906} y={362} s={0.8} />
              <Tree x={984} y={406} s={0.92} tone="#3F6449" />
              <Tree x={1062} y={448} s={1.05} />
              <Tree x={1150} y={452} s={0.82} tone="#4F7652" />
              <Bush x={252} y={186} s={1.1} />
              <Bush x={462} y={226} />
              <Bush x={612} y={268} s={1.15} />
              <Bush x={762} y={310} s={0.95} />
            </g>

            {/* ============ DEGRADED PRESENT (clipped to the left) ============ */}
            <g clipPath="url(#cv-clip-reveal)">
              <rect width={W} height={H} fill="url(#cv-sky-bad)" />
              <circle cx="1010" cy="104" r="74" fill="#F0D3A0" opacity="0.35" />
              <circle cx="1010" cy="104" r="40" fill="#EBCB96" opacity="0.75" />
              {/* dust haze and wind-blown soil */}
              <g fill="#E9D2AE">
                <ellipse cx="150" cy="104" rx="96" ry="16" opacity="0.34" />
                <ellipse cx="286" cy="120" rx="60" ry="11" opacity="0.26" />
                <ellipse cx="70" cy="132" rx="44" ry="9" opacity="0.24" />
              </g>
              <g fill="none" stroke="#F4E6CC" strokeLinecap="round" opacity="0.4">
                <path d="M56 82 q30 -8 62 0 t64 0" strokeWidth="2" />
                <path d="M420 58 q24 -6 48 0 t52 0" strokeWidth="1.8" />
                <path d="M640 110 q20 -5 40 0 t44 0" strokeWidth="1.6" opacity="0.7" />
              </g>
              <g fill="#D8B889">
                <circle cx="330" cy="150" r="3" opacity="0.6" />
                <circle cx="360" cy="140" r="2.2" opacity="0.5" />
                <circle cx="208" cy="128" r="2.6" opacity="0.55" />
                <circle cx="560" cy="118" r="2.4" opacity="0.45" />
                <circle cx="606" cy="132" r="3.2" opacity="0.4" />
              </g>

              {/* distant hills, bare */}
              <path
                d="M360 306 C 480 264 560 290 660 282 S 820 302 920 298 S 1080 318 1200 322 L1200 470 L360 470 Z"
                fill="#C4A480"
                opacity="0.6"
              />
              <path
                d="M560 330 C 660 300 740 314 840 318 S 1000 328 1200 342 L1200 470 L560 470 Z"
                fill="#D0B28D"
                opacity="0.6"
              />

              {/* eroded ground body */}
              <path d={BAD_TERRAIN} fill="url(#cv-ground-bad)" />
              <g clipPath="url(#cv-clip-bad)">
                <path d={BAD_SURFACE} fill="none" stroke="#BCA583" strokeWidth="78" strokeLinejoin="round" />
                <path d={BAD_SURFACE} fill="none" stroke="#8B765C" strokeWidth="18" strokeLinejoin="round" />
                <path d={BAD_SURFACE} fill="none" stroke="url(#cv-speck)" strokeWidth="150" strokeLinejoin="round" />
                {/* exposed stones in the subsoil */}
                {[
                  [86, 214, 11, 6],
                  [196, 236, 8, 5],
                  [320, 276, 12, 6],
                  [428, 326, 9, 5],
                  [560, 360, 11, 6],
                  [706, 396, 8, 4.5],
                  [836, 438, 10, 5],
                  [964, 472, 8, 4.5],
                  [1120, 500, 12, 6],
                ].map(([cx, cy, rx, ry], i) => (
                  <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill="#D8C7AB" opacity="0.55" />
                ))}
                {/* bedrock strata */}
                <g fill="none" stroke="#102A24" strokeOpacity="0.14">
                  <path d="M0 524 C 200 512 420 534 640 524 S 1000 510 1200 524" />
                  <path d="M0 546 C 240 534 460 552 700 544 S 1040 532 1200 544" strokeOpacity="0.1" />
                </g>
                {/* rills and gullies cut into the slope */}
                {RILLS.map((r, i) => (
                  <g key={i} fill="none" strokeLinecap="round">
                    <path d={`M${r.x} ${r.y} ${r.d}`} stroke="#6E5A44" strokeWidth="8" opacity="0.9" />
                    <path d={`M${r.x + 2} ${r.y + 2} ${r.d}`} stroke="#D9C6A6" strokeWidth="2.4" opacity="0.75" />
                  </g>
                ))}
                {/* muddy runoff trails */}
                {RILLS.slice(2).map((r, i) => (
                  <path
                    key={i}
                    d={`M${r.x - 1} ${r.y + 2} ${r.d}`}
                    fill="none"
                    stroke="#8B6238"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity="0.55"
                    strokeDasharray="9 7"
                    className="dash-flow"
                  />
                ))}
              </g>

              {/* loose stones on the surface */}
              {[
                [62, 150, 9, 4.5],
                [212, 188, 7, 4],
                [372, 240, 8, 4],
                [566, 304, 7, 3.5],
                [742, 356, 9, 4],
                [892, 398, 6, 3],
              ].map(([cx, cy, rx, ry], i) => (
                <g key={i}>
                  <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#C7B393" />
                  <ellipse cx={cx - rx * 0.25} cy={cy - ry * 0.3} rx={rx * 0.5} ry={ry * 0.4} fill="#E2D4BB" opacity="0.7" />
                </g>
              ))}

              {/* dry stubble and dead wood */}
              {Array.from({ length: 12 }).map((_, i) => {
                const x = 130 + i * 62
                const y = 158 + i * 21
                return (
                  <g key={i} fill="none" stroke="#8E7551" strokeLinecap="round" strokeWidth="1.5" opacity="0.8">
                    <path d={`M${x} ${y} l-3 -8`} />
                    <path d={`M${x + 4} ${y} l2 -7`} />
                  </g>
                )
              })}
              <Stump x={28} y={150} s={0.95} />
              <Stump x={444} y={266} s={0.72} />
              <Stump x={786} y={370} s={0.58} />

              {/* muddy river carrying sediment */}
              <path d={RIVER_BAD} fill="url(#cv-water-bad)" />
              <g fill="none" strokeLinecap="round">
                <path d="M930 461 h64" stroke="#E4C99E" strokeWidth="1.8" opacity="0.6" />
                <path d="M1046 468 h86" stroke="#E4C99E" strokeWidth="1.8" opacity="0.55" />
                <path d="M1100 459 h50" stroke="#8B6238" strokeWidth="2" opacity="0.7" />
                <path d="M968 470 C 1010 468 1040 474 1084 472" stroke="#7A5A36" strokeWidth="4" opacity="0.5" />
              </g>
            </g>

            {/* divider + handle */}
            <g>
              <line x1={clipW} y1="0" x2={clipW} y2={H} stroke="#102A24" strokeOpacity="0.4" strokeWidth="7" />
              <line x1={clipW} y1="0" x2={clipW} y2={H} stroke="#F4F0E7" strokeWidth="2.4" />
              <g
                tabIndex={0}
                role="slider"
                aria-label="Compare the bare slope with the protected slope"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={pos}
                aria-valuetext={state}
                onKeyDown={onKeyDown}
                className="cursor-ew-resize outline-none"
                style={{ outline: 'none' }}
              >
                <circle cx={handleX} cy={H / 2} r="34" fill="transparent" />
                <circle cx={handleX} cy={H / 2} r="23" fill="#102A24" opacity="0.25" />
                <circle cx={handleX} cy={H / 2} r="20" fill="#F4F0E7" stroke="#102A24" strokeWidth="2.5" />
                <path
                  d={`M${handleX - 4} ${H / 2 - 6} l-5 6 l5 6 M${handleX + 4} ${H / 2 - 6} l5 6 l-5 6`}
                  fill="none"
                  stroke="#102A24"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            </g>
          </svg>

          {/* corner labels outside the clipped layers so both stay readable */}
          <span
            className="pointer-events-none absolute left-3 top-3 rounded-sm bg-forest-deep/70 px-2 py-1 font-mono text-[8.5px] uppercase tracking-[0.14em] text-cream transition-opacity duration-200 sm:left-4 sm:top-4 sm:text-[9.5px]"
            style={{ opacity: bareOpacity }}
            aria-hidden
          >
            Degraded · bare slope
          </span>
          <span
            className="pointer-events-none absolute right-3 top-3 rounded-sm bg-forest-deep/70 px-2 py-1 font-mono text-[8.5px] uppercase tracking-[0.14em] text-cream transition-opacity duration-200 sm:right-4 sm:top-4 sm:text-[9.5px]"
            style={{ opacity: goodOpacity }}
            aria-hidden
          >
            Protected · terraced slope
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/45">
            <MoveHorizontal className="h-3.5 w-3.5" /> Drag the divider · or focus the handle and use arrow keys
          </span>
          <span className="font-mono text-[9.5px] tabular-nums uppercase tracking-[0.14em] text-soil" aria-live="polite">
            {state}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden border border-ink/12 bg-ink/10 sm:grid-cols-2">
          <div className="bg-cream/80 px-4 py-3">
            <div className="label text-ink/40">Left · degraded</div>
            <p className="mt-1.5 text-[12px] leading-relaxed text-ink/60">
              Rain detaches soil from bare ground. Runoff gathers into rills, strips the dark topsoil and carries
              mud into the river. What remains is paler, thinner and poorer in organic matter.
            </p>
          </div>
          <div className="bg-cream/80 px-4 py-3">
            <div className="label text-ink/40">Right · protected</div>
            <p className="mt-1.5 text-[12px] leading-relaxed text-ink/60">
              Terraces shorten the slope and slow runoff. Roots and organic matter hold aggregates together, deep
              topsoil builds over time, and the river runs clear.
            </p>
          </div>
        </div>

        <p className="mt-3 text-[11px] leading-relaxed text-ink/45">
          Illustrative landscape. Slope, soil depth and plant cover are schematic; real erosion rates depend on
          climate, soil, slope and management.
        </p>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

const ICONS: Record<string, ComponentType<{ className?: string }>> = {
  contour: Waves,
  terrace: Layers,
  cover: Sprout,
  rotation: RefreshCw,
  mulch: Leaf,
  forest: Trees,
  tillage: Wheat,
  grazing: Footprints,
}

const STATS = [
  {
    k: 'FAO estimate',
    v: '≈ 33%',
    n: 'of the world’s soils are moderately to highly degraded — about one-third.',
  },
  {
    k: 'Loss vs. gain',
    v: '10×+',
    n: 'erosion can move soil off a field faster than it forms — often by more than an order of magnitude.',
  },
  {
    k: 'Formation pace',
    v: 'cm / century',
    n: 'the rough order of magnitude for building topsoil; some soils form far more slowly.',
  },
]

export function Conservation() {
  const quiz = QUIZZES.find((q) => q.id === 'conservation')!

  return (
    <section id="conservation" data-section="14" className="relative bg-cream text-ink">
      <div className="pointer-events-none absolute inset-0 opacity-[0.03] contour-bg" aria-hidden />
      <div className="shell relative pb-20 pt-16 sm:pt-24">
        <SectionHeader
          index="14"
          kicker="Protecting the earth"
          meta="Degradation · conservation · stewardship"
          title={
            <>
              Soil is renewable — <em className="display-italic text-soil">only slowly.</em>
            </>
          }
          lede={
            <>
              A centimetre of topsoil may take centuries to build and a single storm to wash away. Soil
              degradation is not inevitable, though: the practices that protect soil are well understood, widely
              tested and, in many places, simply a matter of choice.
            </>
          }
        />

        <div className="mt-12">
          <Comparison />
        </div>

        {/* Degradation & conservation */}
        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="label text-soil">When soil is lost</div>
            <h3 className="mt-3 text-display-sm">
              Seven ways soil <em className="display-italic">degrades.</em>
            </h3>
            <p className="mt-4 max-w-md text-[13.5px] leading-relaxed text-ink/65">
              Degradation is any decline in a soil’s capacity to support life and land use. It rarely has a single
              cause: drought, poverty, steep slopes and short-term pressure often combine.
            </p>

            <ol className="mt-7">
              {DEGRADATION.map((d, i) => (
                <Reveal key={d.name} delay={i * 0.03}>
                  <li className="flex gap-4 border-t border-ink/12 py-3.5">
                    <span className="mt-0.5 font-mono text-[9.5px] text-soil/70">{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <h4 className="text-[15px] leading-snug">{d.name}</h4>
                      <p className="mt-1 text-[12px] leading-relaxed text-ink/55">{d.copy}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-end justify-between gap-4 border-t border-ink/15 pt-4 lg:border-t-0 lg:pt-0">
              <div>
                <div className="label text-soil">When people protect it</div>
                <h3 className="mt-3 text-display-sm">
                  Eight ways to <em className="display-italic">hold the ground.</em>
                </h3>
              </div>
              <ShieldCheck className="hidden h-6 w-6 shrink-0 text-moss sm:block" aria-hidden />
            </div>
            <p className="mt-4 max-w-xl text-[13.5px] leading-relaxed text-ink/65">
              Most conservation practices work on the same three levers: keep the surface covered, slow the water
              down, and keep living roots in the soil all year.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-x-6 sm:grid-cols-2">
              {CONSERVATION.map((c, i) => {
                const Icon = ICONS[c.icon] ?? Leaf
                return (
                  <Reveal key={c.name} delay={i * 0.035}>
                    <div className="group flex h-full gap-4 border-t border-ink/12 py-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/15 bg-white/50 text-forest transition-colors group-hover:border-forest group-hover:bg-forest group-hover:text-cream">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="font-mono text-[8.5px] text-ink/30">{String(i + 1).padStart(2, '0')}</span>
                          <h4 className="text-[16px] leading-snug">{c.name}</h4>
                        </div>
                        <p className="mt-1 text-[12px] leading-relaxed text-ink/55">{c.copy}</p>
                      </div>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>

        {/* Numbers */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-y border-ink/15 py-7 sm:grid-cols-3 sm:gap-10">
          {STATS.map((s, i) => (
            <Reveal key={s.k} delay={i * 0.06}>
              <div className="border-t border-ink/15 pt-3 sm:border-t-0 sm:pt-0">
                <div className="label text-ink/40">{s.k}</div>
                <div className="mt-2 font-display text-[40px] leading-none text-forest sm:text-[46px]">{s.v}</div>
                <p className="mt-2.5 max-w-xs text-[12px] leading-relaxed text-ink/55">{s.n}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-3 text-[10.5px] leading-relaxed text-ink/40">
          Figures are widely cited order-of-magnitude estimates for teaching; see{' '}
          <Link to="/references" className="underline decoration-ink/25 underline-offset-2 hover:text-ink/70">
            References &amp; sources
          </Link>{' '}
          (FAO soils portal) for the primary material.
        </p>

        {/* Quiz */}
        <div className="mt-16">
          <Quiz quiz={quiz} />
        </div>

        {/* Continue */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-ink/15 pt-6">
          <div>
            <div className="label text-ink/35">Keep exploring</div>
            <p className="mt-1.5 max-w-md text-[13px] leading-relaxed text-ink/55">
              Try the soil tools, or check where these explanations come from.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/learning-lab" className="btn btn-sm btn-primary">
              Open the Learning Lab <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link to="/references" className="btn btn-sm btn-ghost text-ink">
              References &amp; sources
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
