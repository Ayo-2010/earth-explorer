import { useLayoutEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Html, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { terrainHeight, TERRAIN_LABELS } from '@/lib/contours'
import { useReducedMotion } from '@/lib/hooks'
import { SceneFrame } from './SceneFrame'
import { Controls } from './Controls'

const SIZE = 3.6
const HALF = SIZE / 2

function TerrainMesh({
  progressRef,
  story,
  contourStrength,
}: {
  progressRef?: React.MutableRefObject<number>
  story: boolean
  contourStrength?: number
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  const reduced = useReducedMotion()

  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(SIZE, SIZE, 168, 168)
    g.rotateX(-Math.PI / 2)
    const pos = g.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) / HALF
      const z = pos.getZ(i) / HALF
      pos.setY(i, terrainHeight(x, z))
    }
    g.computeVertexNormals()
    return g
  }, [])

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uLow: { value: new THREE.Color('#456B4D') },
        uMid: { value: new THREE.Color('#82966A') },
        uHigh: { value: new THREE.Color('#D8C19A') },
        uSnow: { value: new THREE.Color('#F4F0E7') },
        uContour: { value: 0 },
        uLight: { value: new THREE.Vector3(0.55, 0.82, 0.35).normalize() },
      },
      vertexShader: /* glsl */ `
        varying vec3 vNormalW;
        varying vec3 vWorld;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorld = wp.xyz;
          vNormalW = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uLow;
        uniform vec3 uMid;
        uniform vec3 uHigh;
        uniform vec3 uSnow;
        uniform float uContour;
        uniform vec3 uLight;
        varying vec3 vNormalW;
        varying vec3 vWorld;

        void main() {
          float h = clamp((vWorld.y + 0.05) / 0.78, 0.0, 1.0);
          vec3 col = mix(uLow, uMid, smoothstep(0.02, 0.42, h));
          col = mix(col, uHigh, smoothstep(0.45, 0.78, h));
          col = mix(col, uSnow, smoothstep(0.76, 0.94, h));

          vec3 n = normalize(vNormalW);
          float diff = max(dot(n, normalize(uLight)), 0.0);
          float slope = clamp(1.0 - n.y, 0.0, 1.0);
          col *= 0.62 + 0.55 * diff;
          col = mix(col, col * vec3(0.82, 0.78, 0.72), slope * 0.35);

          // Contour lines at fixed elevation intervals.
          float interval = 0.075;
          float d = abs(fract(vWorld.y / interval + 0.5) - 0.5) * interval;
          float w = fwidth(vWorld.y) * 1.15;
          float line = 1.0 - smoothstep(0.0, w + 0.0012, d);
          col = mix(col, vec3(0.96, 0.93, 0.86), line * uContour * 0.65);

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    })
  }, [])

  useFrame(({ camera }, delta) => {
    const p = progressRef?.current ?? 1
    if (story && meshRef.current) {
      const target = 0.035 + p * 0.965
      meshRef.current.scale.y += (target - meshRef.current.scale.y) * Math.min(1, delta * 6)
    }
    if (material) {
      const target = contourStrength ?? (story ? THREE.MathUtils.smoothstep(p, 0.5, 0.86) : 1)
      const u = material.uniforms.uContour
      u.value += (target - u.value) * Math.min(1, delta * 5)
    }
    if (story) {
      const angle = -0.95 + p * 0.55
      const radius = 5.0 - p * 1.15
      const targetY = 4.1 - p * 1.7
      camera.position.x += (Math.sin(angle) * radius - camera.position.x) * Math.min(1, delta * 3)
      camera.position.z += (Math.cos(angle) * radius - camera.position.z) * Math.min(1, delta * 3)
      camera.position.y += (targetY - camera.position.y) * Math.min(1, delta * 3)
      camera.lookAt(0, 0.12, 0)
    }
    if (reduced && meshRef.current) {
      meshRef.current.scale.y = 0.035 + p * 0.965
    }
  })

  return (
    <mesh ref={meshRef} geometry={geometry} scale={[1, story ? 0.04 : 1, 1]}>
      <primitive object={material} attach="material" />
    </mesh>
  )
}

function Water() {
  return (
    <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[SIZE + 0.4, SIZE + 0.4, 1, 1]} />
      <meshStandardMaterial
        color="#2c5f75"
        transparent
        opacity={0.86}
        roughness={0.18}
        metalness={0.25}
      />
    </mesh>
  )
}

function Base() {
  return (
    <mesh position={[0, -0.45, 0]}>
      <boxGeometry args={[SIZE + 0.02, 0.9, SIZE + 0.02]} />
      <meshStandardMaterial color="#0d1f1b" roughness={1} />
    </mesh>
  )
}

function Labels({
  onSelect,
  activeId,
  fit,
  labelScale,
  pins,
}: {
  onSelect?: (id: string) => void
  activeId?: string
  fit: number
  labelScale: number
  pins: boolean
}) {
  return (
    <>
      {TERRAIN_LABELS.map((label, index) => {
        const y = terrainHeight(label.x, label.z)
        const active = activeId === label.id
        return (
          <Html
            key={label.id}
            position={[label.x * HALF, Math.max(0.02, y) + 0.08, label.z * HALF]}
            center
            distanceFactor={pins ? undefined : 6.5 * fit * labelScale}
            zIndexRange={[15, 15]}
          >
            {pins ? (
              // Narrow canvases: compact numbered pins pinned to the feature
              // point, matching the numbered chips under the model.
              <button
                type="button"
                onClick={() => onSelect?.(label.id)}
                aria-label={label.name}
                aria-pressed={active}
                className={`group flex flex-col items-center outline-none transition-opacity ${
                  activeId && !active ? 'opacity-60' : 'opacity-100'
                }`}
                style={{ pointerEvents: 'auto', transform: 'translateY(-50%)' }}
              >
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full border font-mono text-[10px] font-medium tracking-[0.04em] shadow-[0_4px_12px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-colors ${
                    active
                      ? 'border-sand bg-sand text-forest'
                      : 'border-cream/60 bg-forest/90 text-cream group-hover:border-sand'
                  }`}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className={`h-[7px] w-px ${active ? 'bg-sand' : 'bg-cream/60'}`} />
                <span
                  className={`h-[5px] w-[5px] rounded-full ring-2 ${
                    active ? 'bg-sand ring-sand/30' : 'bg-sand ring-sand/20'
                  }`}
                />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onSelect?.(label.id)}
                aria-pressed={active}
                className={`group flex -translate-y-2 flex-col items-center gap-1 outline-none transition-opacity ${
                  activeId && !active ? 'opacity-60' : 'opacity-100'
                }`}
                style={{ pointerEvents: 'auto' }}
              >
                <span
                  className={`whitespace-nowrap rounded-full border bg-forest/85 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.16em] backdrop-blur-sm transition-colors group-hover:border-sand group-hover:text-sand ${
                    active ? 'border-sand text-sand' : 'border-cream/40 text-cream'
                  }`}
                >
                  {label.name}
                </span>
                <span className="h-4 w-px bg-cream/50" />
                <span className="h-1.5 w-1.5 rounded-full bg-sand ring-2 ring-sand/25" />
              </button>
            )}
          </Html>
        )
      })}
    </>
  )
}

function Rig({
  story,
  progressRef,
  showLabels,
  onSelect,
  activeId,
  contourStrength,
  interactive,
}: {
  story: boolean
  progressRef?: React.MutableRefObject<number>
  showLabels?: boolean
  onSelect?: (id: string) => void
  activeId?: string
  contourStrength?: number
  interactive: boolean
}) {
  const { camera, size } = useThree()
  const aspect = size.width / Math.max(1, size.height)
  // A narrow or portrait canvas has a tighter horizontal field of view, so
  // pull the camera back to keep the whole terrain block in frame.
  const fit = interactive ? THREE.MathUtils.clamp(1.6 / aspect, 1, 2.4) : 1
  // Shrink the projected name pills in step with the narrower view so they
  // keep the same breathing room they have on a wide canvas.
  const labelScale = interactive ? THREE.MathUtils.clamp(aspect / 1.45, 0.64, 1) : 1
  // Below roughly a phone-width canvas, name pills no longer fit around the
  // terrain, so the labels switch to compact numbered pins.
  const pins = interactive && size.width < 390
  const appliedFit = useRef<number | null>(null)

  useLayoutEffect(() => {
    if (!interactive) return
    const previous = appliedFit.current
    appliedFit.current = fit
    const ratio = previous === null ? fit : fit / previous
    if (Math.abs(ratio - 1) < 0.001) return
    const target = new THREE.Vector3(0, 0.1, 0)
    const offset = camera.position.clone().sub(target)
    const distance = THREE.MathUtils.clamp(offset.length() * ratio, 3.2, 8 * fit)
    camera.position.copy(target).add(offset.setLength(distance))
  }, [camera, fit, interactive])

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 6, 2]} intensity={1.4} color="#fff2dc" />
      <TerrainMesh progressRef={progressRef} story={story} contourStrength={contourStrength} />
      <Water />
      <Base />
      {showLabels && (
        <Labels onSelect={onSelect} activeId={activeId} fit={fit} labelScale={labelScale} pins={pins} />
      )}
      {interactive && (
        <Controls
          enablePan={false}
          minDistance={3.2}
          maxDistance={8 * fit}
          maxPolarAngle={Math.PI / 2.08}
          minPolarAngle={0.2}
          autoRotate
          autoRotateSpeed={0.35}
          target={[0, 0.1, 0]}
        />
      )}
    </>
  )
}

export function TerrainScene({
  progressRef,
  className,
  story = true,
  showLabels = false,
  onSelect,
  activeId,
  interactive = false,
  contourStrength,
  label = 'Interactive 3D terrain model showing hills, a mountain ridge, a river valley and a lowland plain',
}: {
  progressRef?: React.MutableRefObject<number>
  className?: string
  story?: boolean
  showLabels?: boolean
  onSelect?: (id: string) => void
  activeId?: string
  interactive?: boolean
  contourStrength?: number
  label?: string
}) {
  const reduced = useReducedMotion()
  return (
    <SceneFrame className={className} label={label}>
      {(frameloop) => (
        <Canvas
          dpr={[1, 1.6]}
          frameloop={frameloop}
          camera={{ position: [2.4, 3.6, 3.4], fov: 38, near: 0.1, far: 60 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          onCreated={({ gl, scene }) => {
            gl.toneMapping = THREE.ACESFilmicToneMapping
            gl.toneMappingExposure = 1.05
            scene.fog = new THREE.FogExp2('#0a1c18', 0.045)
          }}
        >
          <Rig
            story={story && !reduced}
            progressRef={progressRef}
            showLabels={showLabels}
            onSelect={onSelect}
            activeId={activeId}
            contourStrength={contourStrength}
            interactive={interactive}
          />
        </Canvas>
      )}
    </SceneFrame>
  )
}
