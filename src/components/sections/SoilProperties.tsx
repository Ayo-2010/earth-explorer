import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Beaker, CircleDot, FlaskConical, Gauge, Leaf, Pause, Play, RotateCcw } from 'lucide-react'
import { PROPERTY_GROUPS, type SoilProperty } from '@/data/soil'
import { SectionHeader } from '@/components/ui/Layout'
import { cn } from '@/lib/utils'

const CREAM = '#F4F0E7'
const SAND = '#D8C19A'
const WATER = '#9DC7D8'
const MOSS = '#82966A'
const SOIL = '#A66A42'

function Svg({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 420 300" className="h-full w-full" role="img" aria-label={label}>
      {children}
    </svg>
  )
}

function Caption({ x = 210, y = 288, children }: { x?: number; y?: number; children: ReactNode }) {
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fontFamily="IBM Plex Mono, monospace"
      fontSize="8.5"
      letterSpacing="1.2"
      fill={CREAM}
      fillOpacity="0.45"
    >
      {children}
    </text>
  )
}

function TextureDemo() {
  const groups = [
    { label: 'SAND', note: '0.05 – 2 mm', color: SAND, r: 7, cols: 5, rows: 3, x: 40, y: 54 },
    { label: 'SILT', note: '0.002 – 0.05 mm', color: '#C9BDA6', r: 3.6, cols: 7, rows: 4, x: 175, y: 54 },
    { label: 'CLAY', note: '< 0.002 mm', color: '#B98A63', r: 1.7, cols: 11, rows: 6, x: 285, y: 54 },
  ]
  return (
    <Svg label="Particle-size comparison: sand grains are large, silt intermediate and clay tiny, with far more surface area per gram.">
      {groups.map((g) => (
        <g key={g.label}>
          {Array.from({ length: g.cols * g.rows }).map((_, i) => {
            const col = i % g.cols
            const row = Math.floor(i / g.cols)
            return (
              <circle
                key={i}
                cx={g.x + col * (g.r * 2 + 3) + ((i * 5) % 3)}
                cy={g.y + row * (g.r * 2 + 3) + ((i * 3) % 3)}
                r={g.r}
                fill={g.color}
                opacity={0.5 + (i % 4) * 0.1}
              />
            )
          })}
          <text
            x={g.x + 40}
            y={214}
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
            letterSpacing="1.4"
            fill={CREAM}
            fillOpacity="0.8"
          >
            {g.label}
          </text>
          <text
            x={g.x + 40}
            y={228}
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="7"
            fill={CREAM}
            fillOpacity="0.35"
          >
            {g.note}
          </text>
        </g>
      ))}
      <line x1="40" y1="246" x2="380" y2="246" stroke={CREAM} strokeOpacity="0.15" />
      <text x="40" y="262" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill={CREAM} fillOpacity="0.4">
        SURFACE AREA PER GRAM →
      </text>
      <path d="M300 258 L380 258" stroke={SAND} strokeWidth="1" markerEnd="url(#arr)" />
      <defs>
        <marker id="arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 Z" fill={SAND} />
        </marker>
      </defs>
      <Caption>Clay holds far more water and nutrients because of its enormous surface area</Caption>
    </Svg>
  )
}

function StructureDemo() {
  const blocks = [
    { label: 'Granular', note: 'crumb-like · good', kind: 'granular' },
    { label: 'Blocky', note: 'subsoil · moderate', kind: 'blocky' },
    { label: 'Prismatic', note: 'clay-rich · vertical', kind: 'prismatic' },
    { label: 'Massive', note: 'compacted · poor', kind: 'massive' },
  ]
  return (
    <Svg label="Four soil structure types: granular crumbs, blocky aggregates, vertical prisms and massive compacted soil.">
      {blocks.map((b, i) => {
        const x = 26 + (i % 2) * 190
        const y = 34 + Math.floor(i / 2) * 124
        return (
          <g key={b.label} transform={`translate(${x}, ${y})`}>
            <rect width="178" height="104" fill={CREAM} fillOpacity="0.035" stroke={CREAM} strokeOpacity="0.12" />
            {b.kind === 'granular' &&
              Array.from({ length: 26 }).map((_, j) => (
                <circle
                  key={j}
                  cx={12 + ((j * 29) % 154)}
                  cy={12 + ((j * 37) % 80)}
                  r={4 + (j % 3) * 2}
                  fill={SOIL}
                  opacity={0.35 + (j % 3) * 0.12}
                />
              ))}
            {b.kind === 'blocky' &&
              Array.from({ length: 12 }).map((_, j) => (
                <rect
                  key={j}
                  x={10 + (j % 4) * 41}
                  y={10 + Math.floor(j / 4) * 29}
                  width={32}
                  height={22}
                  rx={3}
                  fill={SOIL}
                  opacity={0.3 + (j % 3) * 0.1}
                />
              ))}
            {b.kind === 'prismatic' &&
              Array.from({ length: 5 }).map((_, j) => (
                <rect
                  key={j}
                  x={12 + j * 32}
                  y={8}
                  width={22}
                  height={86}
                  rx={4}
                  fill={SOIL}
                  opacity={0.28 + (j % 2) * 0.12}
                />
              ))}
            {b.kind === 'massive' && (
              <>
                <rect x="8" y="8" width="162" height="86" fill={SOIL} opacity="0.55" />
                <path d="M8 40 H170 M8 70 H170" stroke="#0A1C18" strokeOpacity="0.35" />
              </>
            )}
            <text x="10" y="122" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill={CREAM} fillOpacity="0.75">
              {b.label.toUpperCase()}
            </text>
            <text x="10" y="134" fontFamily="IBM Plex Mono, monospace" fontSize="7" fill={CREAM} fillOpacity="0.35">
              {b.note}
            </text>
          </g>
        )
      })}
      <Caption>Aggregates create pores — structure is how particles are glued into a working architecture</Caption>
    </Svg>
  )
}

function ColourDemo() {
  const swatches = [
    { color: '#2C1E15', label: 'Dark brown', note: 'organic matter' },
    { color: '#8C4A2F', label: 'Red', note: 'iron oxides' },
    { color: '#B08A4A', label: 'Yellow', note: 'hydrated iron' },
    { color: '#6B7A72', label: 'Grey / blue', note: 'waterlogging' },
    { color: '#D9D2C2', label: 'White', note: 'carbonate or salt' },
  ]
  return (
    <Svg label="Soil colour swatches and their common interpretations: dark brown for organic matter, red and yellow for iron oxides, grey for waterlogging, white for carbonate or salt.">
      {swatches.map((s, i) => (
        <g key={s.label} transform={`translate(${24 + i * 76}, 50)`}>
          <rect width="64" height="96" fill={s.color} stroke={CREAM} strokeOpacity="0.2" />
          <text
            x="32"
            y="116"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8"
            fill={CREAM}
            fillOpacity="0.75"
          >
            {s.label.toUpperCase()}
          </text>
          <text
            x="32"
            y="129"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="6.5"
            fill={CREAM}
            fillOpacity="0.35"
          >
            {s.note}
          </text>
        </g>
      ))}
      <text x="24" y="212" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill={CREAM} fillOpacity="0.45">
        COLOUR IS A CLUE, NOT A CLASSIFICATION
      </text>
      <text x="24" y="228" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill={CREAM} fillOpacity="0.45">
        MOISTURE AND LIGHT CHANGE WHAT YOU SEE
      </text>
      <Caption>Always interpret colour together with texture, depth and drainage</Caption>
    </Svg>
  )
}

function PorosityDemo() {
  const draw = (x: number, compacted: boolean) => (
    <g transform={`translate(${x}, 52)`}>
      <rect width="150" height="150" fill={CREAM} fillOpacity="0.04" stroke={CREAM} strokeOpacity="0.2" />
      {Array.from({ length: compacted ? 44 : 30 }).map((_, i) => {
        const cols = compacted ? 7 : 6
        const cell = 150 / cols
        const cx = (i % cols) * cell + cell / 2 + ((i * 7) % 5)
        const cy = Math.floor(i / cols) * cell + cell / 2 + ((i * 5) % 5)
        return (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={compacted ? cell * 0.46 : cell * 0.34}
            fill={SOIL}
            opacity={0.55}
          />
        )
      })}
      <text
        x="75"
        y="172"
        textAnchor="middle"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="8.5"
        fill={CREAM}
        fillOpacity="0.7"
      >
        {compacted ? 'COMPACTED · ~35%' : 'WELL STRUCTURED · ~50%'}
      </text>
      <text
        x="75"
        y="186"
        textAnchor="middle"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="7"
        fill={CREAM}
        fillOpacity="0.35"
      >
        {compacted ? 'fewer, smaller pores' : 'connected pore space'}
      </text>
    </g>
  )
  return (
    <Svg label="Two soil squares comparing pore space: a well-structured soil has about 50 percent pores, a compacted soil about 35 percent with fewer connected pores.">
      {draw(36, false)}
      {draw(234, true)}
      <Caption>Porosity is the share of volume that is pore space — typically 40–60% in surface soils</Caption>
    </Svg>
  )
}

function PermeabilityDemo() {
  const columns = [
    { x: 66, label: 'SAND', note: 'rapid', dur: 1.1, color: SAND },
    { x: 226, label: 'CLAY', note: 'slow', dur: 4.4, color: '#8C5535' },
  ]
  return (
    <Svg label="Water percolating through sand quickly and through clay slowly.">
      {columns.map((c) => (
        <g key={c.label}>
          <rect x={c.x} y="54" width="120" height="176" fill={c.color} opacity="0.18" stroke={CREAM} strokeOpacity="0.18" />
          <rect x={c.x} y="54" width="120" height="176" fill="none" stroke={CREAM} strokeOpacity="0.18" />
          {Array.from({ length: 5 }).map((_, i) => (
            <circle
              key={i}
              cx={c.x + 20 + i * 20}
              cy="62"
              r="2.6"
              fill={WATER}
              className="percolate"
              style={{ animationDuration: `${c.dur}s`, animationDelay: `${i * (c.dur / 5)}s` }}
            />
          ))}
          <rect x={c.x} y="206" width="120" height="24" fill={WATER} opacity="0.3" />
          <text
            x={c.x + 60}
            y="44"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
            letterSpacing="1.4"
            fill={CREAM}
            fillOpacity="0.8"
          >
            {c.label}
          </text>
          <text
            x={c.x + 60}
            y="248"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8"
            fill={CREAM}
            fillOpacity="0.4"
          >
            {c.note}
          </text>
        </g>
      ))}
      <Caption>Large, connected pores transmit water quickly; fine pores slow it down</Caption>
    </Svg>
  )
}

function BulkDemo() {
  return (
    <Svg label="Two cubes of the same volume: loose soil has lower bulk density, compacted soil higher.">
      {[
        { x: 54, label: 'LOOSE', value: '1.1 g/cm³', gap: 1 },
        { x: 234, label: 'COMPACTED', value: '1.6 g/cm³', gap: 0.62 },
      ].map((b) => (
        <g key={b.label}>
          <rect x={b.x} y="58" width="132" height="132" fill={SOIL} opacity="0.22" stroke={CREAM} strokeOpacity="0.2" />
          {Array.from({ length: 42 }).map((_, i) => (
            <circle
              key={i}
              cx={b.x + 10 + ((i * 37) % 112) * b.gap}
              cy={68 + ((i * 53) % 112) * b.gap}
              r="3"
              fill={CREAM}
              opacity="0.35"
            />
          ))}
          <text
            x={b.x + 66}
            y="212"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
            letterSpacing="1.4"
            fill={CREAM}
            fillOpacity="0.8"
          >
            {b.label}
          </text>
          <text
            x={b.x + 66}
            y="228"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8"
            fill={SAND}
            fillOpacity="0.75"
          >
            {b.value}
          </text>
        </g>
      ))}
      <Caption>Same volume, more mass — compaction squeezes out pore space</Caption>
    </Svg>
  )
}

function WaterDemo() {
  return (
    <Svg label="Diagram of soil water categories: gravitational water drains, available water sits between field capacity and wilting point, and unavailable water remains bound.">
      <rect x="96" y="48" width="96" height="196" fill={CREAM} fillOpacity="0.04" stroke={CREAM} strokeOpacity="0.2" />
      {[
        { y: 48, h: 40, color: WATER, o: 0.45, label: 'Gravitational', note: 'drains freely' },
        { y: 88, h: 96, color: MOSS, o: 0.5, label: 'Available water', note: 'roots can take it up' },
        { y: 184, h: 34, color: SOIL, o: 0.5, label: 'Wilting point', note: 'held too tightly' },
        { y: 218, h: 26, color: '#4A4A44', o: 0.7, label: 'Unavailable', note: 'bound in minerals' },
      ].map((b) => (
        <g key={b.label}>
          <rect x="96" y={b.y} width="96" height={b.h} fill={b.color} opacity={b.o} />
          <line x1="96" y1={b.y} x2="192" y2={b.y} stroke={CREAM} strokeOpacity="0.25" />
          <line x1="192" y1={b.y + b.h / 2} x2="210" y2={b.y + b.h / 2} stroke={CREAM} strokeOpacity="0.3" />
          <text
            x="216"
            y={b.y + b.h / 2 - 2}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.5"
            fill={CREAM}
            fillOpacity="0.8"
          >
            {b.label.toUpperCase()}
          </text>
          <text
            x="216"
            y={b.y + b.h / 2 + 9}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="7"
            fill={CREAM}
            fillOpacity="0.35"
          >
            {b.note}
          </text>
        </g>
      ))}
      <g stroke={MOSS} strokeWidth="2" fill="none" opacity="0.8">
        <path d="M144 48 C140 78 152 94 146 120 C142 140 152 156 148 178" />
        <path d="M146 90 C132 100 126 112 124 122" strokeWidth="1.2" />
        <path d="M148 132 C162 142 168 154 170 166" strokeWidth="1.2" />
      </g>
      <text x="60" y="44" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill={CREAM} fillOpacity="0.4">
        FIELD CAPACITY
      </text>
      <Caption>Plant-available water is the range between field capacity and the wilting point</Caption>
    </Svg>
  )
}

function availability(ph: number) {
  const bell = (center: number, width: number, min = 0.12) => Math.max(min, Math.min(1, 1 - Math.abs(ph - center) / width))
  return [
    { key: 'N', value: bell(6.8, 2.2) },
    { key: 'P', value: bell(6.5, 1.6) },
    { key: 'K', value: bell(6.9, 3.2) },
    { key: 'Ca', value: Math.min(1, 0.35 + (ph - 4) / 4) },
    { key: 'Fe', value: Math.max(0.08, 1 - (ph - 4.5) / 3.4) },
  ]
}

function PhDemo() {
  const [ph, setPh] = useState(6.4)
  const bars = availability(ph)
  const x = 46 + ((ph - 4) / 5) * 328
  return (
    <div>
      <svg viewBox="0 0 420 226" className="w-full" role="img" aria-label={`pH scale with the needle at pH ${ph.toFixed(1)} and nutrient availability bars.`}>
        <defs>
          <linearGradient id="ph-scale" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#B04A2E" />
            <stop offset="28%" stopColor="#D08A4A" />
            <stop offset="50%" stopColor="#8FA36B" />
            <stop offset="72%" stopColor="#5E8B80" />
            <stop offset="100%" stopColor="#315F79" />
          </linearGradient>
        </defs>
        <rect x="46" y="42" width="328" height="10" rx="5" fill="url(#ph-scale)" opacity="0.85" />
        {[4, 5, 6, 7, 8, 9].map((v) => {
          const px = 46 + ((v - 4) / 5) * 328
          return (
            <g key={v}>
              <line x1={px} y1="52" x2={px} y2="58" stroke={CREAM} strokeOpacity="0.4" />
              <text x={px} y="72" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill={CREAM} fillOpacity="0.5">
                {v}
              </text>
            </g>
          )
        })}
        <line x1={x} y1="30" x2={x} y2="56" stroke={CREAM} strokeWidth="2" />
        <circle cx={x} cy="28" r="4" fill={CREAM} />
        <text x={x} y="20" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill={SAND}>
          {ph.toFixed(1)}
        </text>
        <text x="46" y="88" fontFamily="IBM Plex Mono, monospace" fontSize="7.5" letterSpacing="1.2" fill={CREAM} fillOpacity="0.35">
          ACID
        </text>
        <text x="374" y="88" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="7.5" letterSpacing="1.2" fill={CREAM} fillOpacity="0.35">
          ALKALINE
        </text>

        {bars.map((b, i) => {
          const bh = 10 + b.value * 70
          const bx = 58 + i * 64
          return (
            <g key={b.key}>
              <rect x={bx} y={168 - bh} width="34" height={bh} fill={b.key === 'Fe' ? SOIL : MOSS} opacity="0.6" />
              <text x={bx + 17} y="184" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill={CREAM} fillOpacity="0.7">
                {b.key}
              </text>
            </g>
          )
        })}
        <line x1="46" y1="168" x2="374" y2="168" stroke={CREAM} strokeOpacity="0.2" />
        <text x="46" y="202" fontFamily="IBM Plex Mono, monospace" fontSize="7.5" fill={CREAM} fillOpacity="0.35">
          NUTRIENT AVAILABILITY (ILLUSTRATIVE)
        </text>
        <text x="374" y="202" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="7.5" fill={CREAM} fillOpacity="0.35">
          pH {ph < 5.5 ? '· strongly acid' : ph > 7.5 ? '· alkaline' : '· near neutral'}
        </text>
      </svg>
      <label className="mt-1 block">
        <span className="flex items-baseline justify-between font-mono text-[8.5px] uppercase tracking-[0.14em] text-cream/40">
          <span>Adjust pH</span>
          <span className="tabular-nums text-cream/70">{ph.toFixed(1)}</span>
        </span>
        <input
          type="range"
          min={4}
          max={9}
          step={0.1}
          value={ph}
          onChange={(e) => setPh(Number(e.target.value))}
          className="mt-1 w-full text-cream"
          aria-label="Soil pH"
        />
      </label>
      <p className="mt-2 text-[10.5px] leading-relaxed text-cream/40">
        Most crops grow best near pH 6–7, but the optimum varies. Acidity can limit phosphorus and molybdenum;
        alkalinity can limit iron, manganese and zinc. This chart is a teaching illustration, not a soil test.
      </p>
    </div>
  )
}

function NutrientsDemo() {
  const points = [4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5]
  const series = [
    { key: 'N', color: MOSS, fn: (p: number) => availability(p)[0].value },
    { key: 'P', color: SAND, fn: (p: number) => availability(p)[1].value },
    { key: 'Fe', color: SOIL, fn: (p: number) => availability(p)[4].value },
  ]
  const px = (p: number) => 50 + ((p - 4.5) / 4) * 320
  const py = (v: number) => 210 - v * 140
  return (
    <Svg label="Line chart of illustrative nutrient availability against pH for nitrogen, phosphorus and iron.">
      <line x1="50" y1="210" x2="374" y2="210" stroke={CREAM} strokeOpacity="0.25" />
      <line x1="50" y1="60" x2="50" y2="210" stroke={CREAM} strokeOpacity="0.25" />
      {[4.5, 5.5, 6.5, 7.5, 8.5].map((p) => (
        <g key={p}>
          <line x1={px(p)} y1="210" x2={px(p)} y2="216" stroke={CREAM} strokeOpacity="0.3" />
          <text x={px(p)} y="228" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="7.5" fill={CREAM} fillOpacity="0.4">
            {p}
          </text>
        </g>
      ))}
      {series.map((s) => (
        <g key={s.key}>
          <path
            d={points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${px(p)} ${py(s.fn(p))}`).join(' ')}
            fill="none"
            stroke={s.color}
            strokeWidth="2"
          />
          <text
            x={px(points[points.length - 1]) + 6}
            y={py(s.fn(points[points.length - 1])) + 3}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.5"
            fill={s.color}
          >
            {s.key}
          </text>
        </g>
      ))}
      <text x="50" y="46" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill={CREAM} fillOpacity="0.4">
        AVAILABILITY
      </text>
      <text x="374" y="246" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill={CREAM} fillOpacity="0.4">
        pH
      </text>
      <Caption>Nutrients peak at different pH values — there is no single perfect pH for everything</Caption>
    </Svg>
  )
}

function SalinityDemo() {
  return (
    <Svg label="A root in salty soil: water moves out of the root because the surrounding solution is more concentrated.">
      <rect x="60" y="70" width="300" height="170" fill={SOIL} opacity="0.18" stroke={CREAM} strokeOpacity="0.15" />
      {Array.from({ length: 46 }).map((_, i) => (
        <circle
          key={i}
          cx={74 + ((i * 41) % 272)}
          cy={82 + ((i * 29) % 144)}
          r={1.6 + (i % 3) * 0.8}
          fill={CREAM}
          opacity={0.35}
        />
      ))}
      <g stroke={MOSS} strokeWidth="4" fill="none" strokeLinecap="round">
        <path d="M210 70 L210 150" />
        <path d="M210 110 C188 124 180 140 176 158" strokeWidth="2.4" />
        <path d="M210 126 C232 140 240 154 244 168" strokeWidth="2.4" />
      </g>
      <g fill="none" stroke={WATER} strokeWidth="1.6" opacity="0.9">
        <path d="M190 100 L166 88" markerEnd="url(#salt-arr)" />
        <path d="M232 104 L256 92" markerEnd="url(#salt-arr)" />
        <path d="M196 132 L172 146" markerEnd="url(#salt-arr)" />
      </g>
      <defs>
        <marker id="salt-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 Z" fill={WATER} />
        </marker>
      </defs>
      <text x="210" y="58" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" letterSpacing="1.2" fill={SAND}>
        EC 4 dS/m · SALTY
      </text>
      <text x="74" y="258" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill={CREAM} fillOpacity="0.45">
        WATER MOVES OUT OF THE ROOT
      </text>
      <Caption>High salinity lowers the water potential — roots struggle to take up water even in wet soil</Caption>
    </Svg>
  )
}

function CecDemo() {
  return (
    <Svg label="Negatively charged clay surfaces holding nutrient cations; hydrogen ions can displace them and cause leaching.">
      <rect x="58" y="76" width="304" height="42" rx="6" fill={SOIL} opacity="0.4" stroke={CREAM} strokeOpacity="0.2" />
      <text x="210" y="102" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" letterSpacing="1.4" fill={CREAM} fillOpacity="0.8">
        CLAY / HUMUS SURFACE
      </text>
      {Array.from({ length: 8 }).map((_, i) => (
        <text
          key={i}
          x={78 + i * 38}
          y="70"
          textAnchor="middle"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="10"
          fill={WATER}
        >
          −
        </text>
      ))}
      {['Ca²⁺', 'K⁺', 'Mg²⁺', 'Ca²⁺', 'K⁺'].map((c, i) => (
        <g key={i} className="animate-drift" style={{ animationDelay: `${i * 0.4}s` }}>
          <circle cx={84 + i * 60} cy="142" r="15" fill={MOSS} opacity="0.22" stroke={MOSS} strokeOpacity="0.5" />
          <text
            x={84 + i * 60}
            y="146"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
            fill={CREAM}
            fillOpacity="0.85"
          >
            {c}
          </text>
        </g>
      ))}
      <path d="M300 172 C320 196 310 220 280 236" stroke={WATER} strokeWidth="1.6" fill="none" strokeDasharray="4 5" className="dash-flow" />
      <text x="300" y="256" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill={CREAM} fillOpacity="0.4">
        LEACHING
      </text>
      <text x="58" y="256" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill={CREAM} fillOpacity="0.4">
        HELD AGAINST LEACHING
      </text>
      <Caption>More clay and organic matter means a higher cation exchange capacity — a bigger nutrient bank</Caption>
    </Svg>
  )
}

function OrganicDemo() {
  const R = 74
  const C = 2 * Math.PI * R
  const pct = 5
  return (
    <Svg label="Donut chart showing a typical organic matter content of about five percent in a mineral topsoil.">
      <circle cx="128" cy="142" r={R} fill="none" stroke={CREAM} strokeOpacity="0.12" strokeWidth="24" />
      <circle
        cx="128"
        cy="142"
        r={R}
        fill="none"
        stroke={MOSS}
        strokeWidth="24"
        strokeDasharray={`${(pct / 100) * C} ${C}`}
        transform="rotate(-90 128 142)"
        strokeLinecap="butt"
      />
      <text x="128" y="138" textAnchor="middle" fontFamily="Instrument Serif, serif" fontSize="40" fill={CREAM}>
        5%
      </text>
      <text x="128" y="158" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="7" letterSpacing="1.2" fill={CREAM} fillOpacity="0.45">
        ORGANIC MATTER
      </text>
      <g fontFamily="IBM Plex Mono, monospace" fontSize="8" fill={CREAM} fillOpacity="0.6">
        {[
          'Feeds soil life',
          'Builds aggregates',
          'Holds water and nutrients',
          'Stores carbon',
          'Buffers pH',
        ].map((t, i) => (
          <text key={t} x="240" y={92 + i * 26}>
            · {t}
          </text>
        ))}
      </g>
      <text x="240" y="234" fontFamily="IBM Plex Mono, monospace" fontSize="7" fill={CREAM} fillOpacity="0.3">
        A SMALL FRACTION, A LARGE EFFECT
      </text>
      <Caption>A few percent organic matter can transform how a mineral soil behaves</Caption>
    </Svg>
  )
}

function MicrobesDemo() {
  return (
    <Svg label="Microscopic view of soil life: bacteria as small dots, fungal hyphae as long threads, and a root hair.">
      {Array.from({ length: 90 }).map((_, i) => (
        <circle
          key={i}
          cx={40 + ((i * 53) % 340)}
          cy={54 + ((i * 71) % 190)}
          r={1 + (i % 3) * 0.9}
          fill={i % 4 === 0 ? SAND : CREAM}
          opacity={0.25 + (i % 5) * 0.1}
        />
      ))}
      <g stroke={MOSS} strokeWidth="1.2" fill="none" opacity="0.55">
        <path d="M60 200 C110 160 130 210 180 168 C220 136 250 180 300 140 C330 118 356 140 380 110" />
        <path d="M60 200 C100 180 120 230 170 196 C210 168 240 214 290 180" strokeWidth="0.8" />
        <path d="M120 160 C130 130 110 112 126 84" strokeWidth="0.8" />
      </g>
      <g stroke={CREAM} strokeWidth="2.6" fill="none" strokeLinecap="round" opacity="0.5">
        <path d="M360 240 C330 210 300 216 276 186 C256 162 226 168 210 146" />
      </g>
      <text x="40" y="266" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill={CREAM} fillOpacity="0.45">
        BACTERIA · FUNGI · ROOT HAIR
      </text>
      <Caption>A single gram of soil can contain billions of microorganisms</Caption>
    </Svg>
  )
}

function FaunaDemo() {
  return (
    <Svg label="Earthworm burrow in a soil cross-section, with casts and a worm moving through the soil.">
      <rect x="40" y="52" width="340" height="196" fill={SOIL} opacity="0.16" stroke={CREAM} strokeOpacity="0.12" />
      <path
        d="M96 52 C100 90 86 118 100 150 C112 178 96 206 108 248"
        stroke="#2C1E15"
        strokeWidth="14"
        fill="none"
        opacity="0.55"
        strokeLinecap="round"
      />
      <path
        d="M262 52 C258 84 274 108 264 136 C254 164 272 190 264 224"
        stroke="#2C1E15"
        strokeWidth="10"
        fill="none"
        opacity="0.45"
        strokeLinecap="round"
      />
      <g style={{ animation: 'wormCrawl 8s ease-in-out infinite' }}>
        <path
          d="M90 96 q8 -10 16 0 q8 10 16 0 q8 -10 16 0"
          stroke="#D8A08A"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
        />
      </g>
      {[
        { x: 88, y: 200 },
        { x: 104, y: 226 },
        { x: 260, y: 180 },
      ].map((c, i) => (
        <ellipse key={i} cx={c.x} cy={c.y} rx="10" ry="6" fill="#C9B79D" opacity="0.45" />
      ))}
      <text x="40" y="266" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill={CREAM} fillOpacity="0.45">
        BURROWS · CASTS · MIXING
      </text>
      <Caption>Earthworms create channels for water and air, and pull organic matter down into the soil</Caption>
    </Svg>
  )
}

function DecompositionDemo() {
  const [stage, setStage] = useState(0)
  const [playing, setPlaying] = useState(true)
  const stages = [
    { label: 'Fresh litter', mass: 100, note: 'Leaves, roots and residues' },
    { label: 'Fragmentation', mass: 70, note: 'Animals and microbes break it apart' },
    { label: 'Humification', mass: 35, note: 'Stable humus forms' },
    { label: 'Mineralisation', mass: 12, note: 'Nutrients released' },
  ]

  useEffect(() => {
    if (!playing) return
    const t = window.setInterval(() => setStage((s) => (s + 1) % 4), 1800)
    return () => window.clearInterval(t)
  }, [playing])

  const s = stages[stage]
  return (
    <div>
      <svg viewBox="0 0 420 238" className="w-full" role="img" aria-label={`Decomposition stage ${stage + 1}: ${s.label}. Organic mass remaining about ${s.mass} percent.`}>
        <rect x="42" y="48" width="336" height="150" fill={CREAM} fillOpacity="0.035" stroke={CREAM} strokeOpacity="0.12" />
        {Array.from({ length: 4 - Math.floor(stage / 1.4) }).map((_, i) => (
          <g key={`${stage}-${i}`} transform={`translate(${86 + i * 70}, 96)`} opacity={1 - stage * 0.16}>
            <path d="M0 0 C-16 -18 -12 -40 0 -46 C12 -40 16 -18 0 0 Z" fill={stage > 1 ? SOIL : MOSS} opacity="0.8" />
            <path d="M0 0 L0 -42" stroke={CREAM} strokeOpacity="0.25" />
          </g>
        ))}
        {stage >= 1 &&
          Array.from({ length: 14 }).map((_, i) => (
            <circle
              key={i}
              cx={70 + ((i * 47) % 280)}
              cy={130 + ((i * 31) % 54)}
              r={1.5 + (i % 3)}
              fill={stage >= 2 ? '#6B4327' : MOSS}
              opacity="0.6"
            />
          ))}
        {stage >= 2 && (
          <g fill="#4A3A2A" opacity="0.7">
            <ellipse cx="160" cy="166" rx="26" ry="9" />
            <ellipse cx="250" cy="176" rx="34" ry="10" />
          </g>
        )}
        <text x="42" y="36" fontFamily="IBM Plex Mono, monospace" fontSize="8" letterSpacing="1.2" fill={SAND}>
          {s.label.toUpperCase()}
        </text>
        <text x="378" y="36" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill={CREAM} fillOpacity="0.5">
          {s.mass}% MASS REMAINING
        </text>
        <text x="42" y="222" fontFamily="IBM Plex Mono, monospace" fontSize="7.5" fill={CREAM} fillOpacity="0.4">
          {s.note.toUpperCase()}
        </text>
        <rect x="42" y="228" width="336" height="2" fill={CREAM} fillOpacity="0.12" />
        <rect x="42" y="228" width={(336 * s.mass) / 100} height="2" fill={MOSS} />
      </svg>
      <div className="mt-2 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex items-center gap-1.5 rounded-full border border-cream/25 px-3 py-1.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-cream/60 hover:border-cream/50 hover:text-cream"
        >
          {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
          {playing ? 'Pause' : 'Play'}
        </button>
        <button
          type="button"
          onClick={() => {
            setStage(0)
            setPlaying(false)
          }}
          className="inline-flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-cream/40 hover:text-cream/70"
        >
          <RotateCcw className="h-3 w-3" /> Reset
        </button>
      </div>
    </div>
  )
}

function Demo({ kind }: { kind: SoilProperty['demo'] }) {
  switch (kind) {
    case 'texture':
      return <TextureDemo />
    case 'structure':
      return <StructureDemo />
    case 'colour':
      return <ColourDemo />
    case 'porosity':
      return <PorosityDemo />
    case 'permeability':
      return <PermeabilityDemo />
    case 'bulk':
      return <BulkDemo />
    case 'water':
      return <WaterDemo />
    case 'ph':
      return <PhDemo />
    case 'nutrients':
      return <NutrientsDemo />
    case 'salinity':
      return <SalinityDemo />
    case 'cec':
      return <CecDemo />
    case 'organic':
      return <OrganicDemo />
    case 'microbes':
      return <MicrobesDemo />
    case 'fauna':
      return <FaunaDemo />
    case 'decomposition':
      return <DecompositionDemo />
    default:
      return null
  }
}

export function SoilProperties() {
  const [groupId, setGroupId] = useState<'physical' | 'chemical' | 'biological'>('physical')
  const group = PROPERTY_GROUPS.find((g) => g.id === groupId)!
  const [activeName, setActiveName] = useState(group.items[0].name)
  const item = group.items.find((i) => i.name === activeName) ?? group.items[0]

  const switchGroup = (id: 'physical' | 'chemical' | 'biological') => {
    setGroupId(id)
    const next = PROPERTY_GROUPS.find((g) => g.id === id)!
    setActiveName(next.items[0].name)
  }

  return (
    <section id="properties" data-section="08" className="relative bg-cream-dark/40 text-ink">
      <div className="shell pb-20 pt-16 sm:pt-24">
        <SectionHeader
          index="08"
          kicker="Soil properties"
          meta="Physical · chemical · biological"
          title={
            <>
              The soil <em className="display-italic text-soil">laboratory.</em>
            </>
          }
          lede={
            <>
              Texture, structure, pH, salinity, organic matter and living organisms are not separate facts. They
              interact: change one and the others respond. Select a property to see how it is measured and what it
              means.
            </>
          }
        />

        {/* Tabs */}
        <div className="mt-10 flex flex-wrap items-center gap-2 border-b border-ink/15 pb-3">
          {PROPERTY_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => switchGroup(g.id)}
              aria-pressed={groupId === g.id}
              className={cn(
                'inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[9.5px] uppercase tracking-[0.16em] transition-colors',
                groupId === g.id
                  ? 'border-forest bg-forest text-cream'
                  : 'border-ink/20 text-ink/50 hover:border-ink/45 hover:text-ink/80',
              )}
            >
              {g.label}
              <span className={cn('text-[8px]', groupId === g.id ? 'text-cream/50' : 'text-ink/30')}>
                {String(g.items.length).padStart(2, '0')}
              </span>
            </button>
          ))}
          <span className="ml-auto hidden font-mono text-[9px] uppercase tracking-[0.14em] text-ink/35 sm:block">
            {group.items.length} properties
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="max-w-prose text-[13px] leading-relaxed text-ink/60">{group.intro}</p>
            <div className="mt-5">
              {group.items.map((p, i) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => setActiveName(p.name)}
                  aria-pressed={item.name === p.name}
                  className={cn(
                    'flex w-full items-baseline gap-4 border-t py-3.5 text-left transition-colors',
                    item.name === p.name ? 'border-ink/45' : 'border-ink/12 hover:border-ink/30',
                  )}
                >
                  <span className="font-mono text-[8.5px] text-ink/30">{String(i + 1).padStart(2, '0')}</span>
                  <span className="flex-1">
                    <span
                      className={cn(
                        'block text-[15px] leading-snug transition-colors',
                        item.name === p.name ? 'text-ink' : 'text-ink/65',
                      )}
                    >
                      {p.name}
                    </span>
                    <span className="mt-0.5 block text-[11px] leading-relaxed text-ink/40">{p.summary}</span>
                  </span>
                  {p.unit && (
                    <span className="shrink-0 font-mono text-[8px] uppercase tracking-[0.1em] text-ink/30">
                      {p.unit}
                    </span>
                  )}
                  <ArrowRight
                    className={cn(
                      'h-3.5 w-3.5 shrink-0 transition-all',
                      item.name === p.name ? 'text-soil' : 'text-ink/20',
                    )}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="on-dark sticky top-24 border border-cream/15 bg-forest text-cream">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-cream/15 px-5 py-4 sm:px-6">
                <div>
                  <div className="label text-sand">
                    {group.label} property · {item.unit ?? 'observation'}
                  </div>
                  <h3 className="mt-1.5 text-[24px] leading-tight">{item.name}</h3>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20">
                  {groupId === 'physical' ? (
                    <Gauge className="h-4 w-4 text-sand" />
                  ) : groupId === 'chemical' ? (
                    <FlaskConical className="h-4 w-4 text-sand" />
                  ) : (
                    <Leaf className="h-4 w-4 text-sand" />
                  )}
                </div>
              </div>
              <div className="px-3 py-4 sm:px-5">
                <div className="h-[260px] sm:h-[300px]">
                  <Demo key={`${groupId}-${item.demo}-${item.name}`} kind={item.demo} />
                </div>
              </div>
              <div className="border-t border-cream/10 px-5 py-3 text-[11px] leading-relaxed text-cream/40 sm:px-6">
                Diagrams are schematic teaching aids. Values are typical ranges, not measurements of a specific
                soil.
              </div>
            </div>
          </div>
        </div>

        {/* Interaction note */}
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden border border-ink/15 bg-ink/10 sm:grid-cols-3">
          {[
            { icon: CircleDot, k: 'Texture', v: 'sets the stage', n: 'Particle sizes determine the possible range of pores, drainage and nutrient retention.' },
            { icon: Beaker, k: 'Structure', v: 'changes the rules', n: 'Aggregation can turn the same texture into a well-aerated soil — or a compacted one.' },
            { icon: Leaf, k: 'Life', v: 'maintains it', n: 'Roots, fungi and soil animals build and repair the architecture that structure depends on.' },
          ].map((s) => (
            <div key={s.k} className="bg-cream px-5 py-6">
              <s.icon className="h-4 w-4 text-soil" />
              <div className="mt-3 label text-ink/35">{s.k}</div>
              <div className="mt-1 font-display text-[21px] leading-tight">{s.v}</div>
              <p className="mt-2 text-[11.5px] leading-relaxed text-ink/50">{s.n}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-ink/15 pt-4">
          <span className="label text-ink/35">Next — 09 / Topography</span>
          <Link to="/topography#reading" className="label link-u text-ink/60">
            Read the shape of the land
          </Link>
        </div>
      </div>
    </section>
  )
}
