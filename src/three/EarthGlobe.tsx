import { Suspense, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { createEarthAssets, getStarTexture } from './earthTexture'
import { useReducedMotion } from '@/lib/hooks'
import { Controls } from './Controls'

export type EarthMode = 'base' | 'atmosphere' | 'hydrosphere' | 'geosphere' | 'biosphere'

const MODE_TINT: Record<EarthMode, string> = {
  base: '#ffffff',
  atmosphere: '#f2f7f4',
  hydrosphere: '#9dc7d8',
  geosphere: '#d9b08c',
  biosphere: '#b9d6a4',
}

const MODE_EMISSIVE: Record<EarthMode, string> = {
  base: '#000000',
  atmosphere: '#000000',
  hydrosphere: '#0d2f3f',
  geosphere: '#2a1408',
  biosphere: '#0d2410',
}

function Starfield({ animate }: { animate: boolean }) {
  const ref = useRef<THREE.Group>(null)
  const tex = useMemo(() => getStarTexture(), [])
  const { small, large } = useMemo(() => {
    const make = (count: number, radiusMin: number, radiusMax: number) => {
      const positions = new Float32Array(count * 3)
      const colors = new Float32Array(count * 3)
      for (let i = 0; i < count; i++) {
        const r = radiusMin + Math.random() * (radiusMax - radiusMin)
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
        positions[i * 3 + 1] = r * Math.cos(phi)
        positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)
        const warm = Math.random()
        const c = new THREE.Color().setHSL(0.55 + warm * 0.08, 0.15, 0.72 + Math.random() * 0.25)
        colors[i * 3] = c.r
        colors[i * 3 + 1] = c.g
        colors[i * 3 + 2] = c.b
      }
      return { positions, colors }
    }
    return { small: make(1400, 22, 60), large: make(90, 20, 50) }
  }, [])

  useFrame((_, delta) => {
    if (!animate || !ref.current) return
    ref.current.rotation.y += delta * 0.004
  })

  return (
    <group ref={ref}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[small.positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[small.colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.5}
          map={tex}
          transparent
          opacity={0.75}
          depthWrite={false}
          vertexColors
          sizeAttenuation
          blending={THREE.AdditiveBlending}
        />
      </points>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[large.positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[large.colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={1.3}
          map={tex}
          transparent
          opacity={0.9}
          depthWrite={false}
          vertexColors
          sizeAttenuation
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  )
}

function Atmosphere({
  radius,
  mode,
}: {
  radius: number
  mode: EarthMode
}) {
  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color('#7fb4d2') },
        uIntensity: { value: 0.95 },
        uPower: { value: 3.2 },
      },
      vertexShader: /* glsl */ `
        varying vec3 vNormalW;
        varying vec3 vPositionW;
        void main() {
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vPositionW = worldPos.xyz;
          vNormalW = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        uniform float uIntensity;
        uniform float uPower;
        varying vec3 vNormalW;
        varying vec3 vPositionW;
        void main() {
          vec3 viewDir = normalize(cameraPosition - vPositionW);
          float rim = pow(1.0 - abs(dot(normalize(vNormalW), viewDir)), uPower);
          gl_FragColor = vec4(uColor, rim * uIntensity);
        }
      `,
      transparent: true,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  }, [])

  const target = useRef(0.95)
  useEffect(() => {
    target.current = mode === 'atmosphere' ? 2.1 : mode === 'hydrosphere' ? 1.25 : 0.95
    const color = mode === 'hydrosphere' ? '#5fa8cc' : mode === 'biosphere' ? '#8fbfa0' : '#7fb4d2'
    ;(material.uniforms.uColor.value as THREE.Color).set(color)
  }, [mode, material])

  useFrame((_, delta) => {
    const u = material.uniforms.uIntensity
    u.value += (target.current - u.value) * Math.min(1, delta * 3)
  })

  return (
    <mesh scale={1.18} renderOrder={2}>
      <sphereGeometry args={[radius, 64, 64]} />
      <primitive object={material} attach="material" />
    </mesh>
  )
}

function EarthModel({
  mode,
  radius,
  spin,
  scrollProgress,
  scrollMode,
  showClouds,
}: {
  mode: EarthMode
  radius: number
  spin: boolean
  scrollProgress?: React.MutableRefObject<number>
  scrollMode?: 'hero' | 'none'
  showClouds: boolean
}) {
  const assets = useMemo(() => createEarthAssets(), [])
  const { size, camera } = useThree()
  const outer = useRef<THREE.Group>(null)
  const globe = useRef<THREE.Group>(null)
  const materialRef = useRef<THREE.MeshStandardMaterial>(null)
  const cloudRef = useRef<THREE.MeshStandardMaterial>(null)
  const bioRef = useRef<THREE.PointsMaterial>(null)
  const targetTint = useMemo(() => new THREE.Color(MODE_TINT[mode]), [mode])
  const targetEmissive = useMemo(() => new THREE.Color(MODE_EMISSIVE[mode]), [mode])

  const bioGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    const arr = new Float32Array(assets.landPoints.length * 3)
    assets.landPoints.forEach((p, i) => {
      arr[i * 3] = p.x * radius
      arr[i * 3 + 1] = p.y * radius
      arr[i * 3 + 2] = p.z * radius
    })
    geo.setAttribute('position', new THREE.BufferAttribute(arr, 3))
    return geo
  }, [assets, radius])

  useFrame((_, delta) => {
    if (globe.current && spin) globe.current.rotation.y += delta * 0.055
    if (materialRef.current) {
      materialRef.current.color.lerp(targetTint, Math.min(1, delta * 2.6))
      materialRef.current.emissive.lerp(targetEmissive, Math.min(1, delta * 2.6))
    }
    if (cloudRef.current) {
      const targetOpacity = mode === 'atmosphere' ? 0.78 : mode === 'hydrosphere' ? 0.28 : showClouds ? 0.5 : 0
      cloudRef.current.opacity += (targetOpacity - cloudRef.current.opacity) * Math.min(1, delta * 2.4)
    }
    if (bioRef.current) {
      const targetOpacity = mode === 'biosphere' ? 1 : 0
      bioRef.current.opacity += (targetOpacity - bioRef.current.opacity) * Math.min(1, delta * 3)
    }
    if (scrollMode === 'hero' && outer.current && scrollProgress) {
      const p = scrollProgress.current
      const s = 1 + p * 1.05
      // The canvas is full-bleed, so place the globe in the open right-hand
      // part of the frame in world units. Keeps it clear of the copy column
      // and centred in view as it scales up.
      const aspect = size.height > 0 ? size.width / size.height : 1
      const fov = (camera as THREE.PerspectiveCamera).fov ?? 42
      const dist = Math.abs(camera.position.z) || 4.3
      const halfH = Math.tan((fov * Math.PI) / 360) * dist
      const halfW = halfH * Math.max(0.4, aspect)
      const frac = THREE.MathUtils.lerp(0.68, 0.74, THREE.MathUtils.clamp((aspect - 0.6) / 1.0, 0, 1))
      outer.current.position.x = (frac - 0.5) * 2 * halfW
      outer.current.position.y = -p * 0.55
      outer.current.scale.setScalar(s)
      outer.current.rotation.y = p * 0.5
      outer.current.rotation.x = p * 0.12
    }
  })

  return (
    <group ref={outer}>
      <group ref={globe} rotation={[0, 2.2, 0]}>
        <group rotation={[0, 0, 0.408]}>
          <mesh>
            <sphereGeometry args={[radius, 96, 96]} />
            <meshStandardMaterial
              ref={materialRef}
              map={assets.color}
              bumpMap={assets.bump}
              bumpScale={0.025}
              roughnessMap={assets.roughness}
              roughness={1}
              metalness={0.06}
              emissiveIntensity={0.9}
            />
          </mesh>

          <mesh scale={1.012} renderOrder={1}>
            <sphereGeometry args={[radius, 64, 64]} />
            <meshStandardMaterial
              ref={cloudRef}
              map={assets.clouds}
              transparent
              opacity={0.5}
              depthWrite={false}
              roughness={1}
              metalness={0}
              side={THREE.DoubleSide}
            />
          </mesh>

          <points geometry={bioGeometry} renderOrder={3}>
            <pointsMaterial
              ref={bioRef}
              color="#b6e08e"
              size={0.016}
              transparent
              opacity={0}
              depthWrite={false}
              sizeAttenuation
              blending={THREE.AdditiveBlending}
            />
          </points>
        </group>
      </group>
      <Atmosphere radius={radius} mode={mode} />
    </group>
  )
}

function CameraSetup({ z }: { z: number }) {
  const { camera } = useThree()
  useEffect(() => {
    camera.position.set(0, 0, z)
    camera.lookAt(0, 0, 0)
  }, [camera, z])
  return null
}

export interface EarthCanvasProps {
  mode?: EarthMode
  radius?: number
  cameraZ?: number
  interactive?: boolean
  autoRotate?: boolean
  showStars?: boolean
  showClouds?: boolean
  scrollProgress?: React.MutableRefObject<number>
  scrollMode?: 'hero' | 'none'
  className?: string
  dpr?: [number, number]
  ariaLabel?: string
}

export function EarthCanvas({
  mode = 'base',
  radius = 1.5,
  cameraZ = 4.6,
  interactive = false,
  autoRotate = true,
  showStars = true,
  showClouds = true,
  scrollProgress,
  scrollMode = 'none',
  className,
  dpr = [1, 1.75],
  ariaLabel = 'Interactive 3D model of planet Earth',
}: EarthCanvasProps) {
  const reduced = useReducedMotion()

  return (
    <div className={className} role="img" aria-label={ariaLabel}>
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0, cameraZ], fov: 42, near: 0.1, far: 200 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        frameloop={reduced ? 'demand' : 'always'}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping
          gl.toneMappingExposure = 1.12
        }}
      >
        <Suspense fallback={null}>
          <CameraSetup z={cameraZ} />
          <ambientLight intensity={0.16} />
          <directionalLight position={[6, 3, 5]} intensity={2.6} color="#fff4e2" />
          <directionalLight position={[-5, -1, -4]} intensity={0.55} color="#6f9fbd" />
          <directionalLight position={[0, -4, 2]} intensity={0.18} color="#cfe3d6" />
          {showStars && <Starfield animate={!reduced} />}
          <EarthModel
            mode={mode}
            radius={radius}
            spin={!reduced}
            scrollProgress={scrollProgress}
            scrollMode={scrollMode}
            showClouds={showClouds}
          />
          {interactive && (
            <Controls
              enablePan={false}
              enableZoom={false}
              rotateSpeed={0.5}
              autoRotate={autoRotate && !reduced}
              autoRotateSpeed={0.28}
              minPolarAngle={0.35}
              maxPolarAngle={Math.PI - 0.35}
            />
          )}
        </Suspense>
      </Canvas>
    </div>
  )
}
