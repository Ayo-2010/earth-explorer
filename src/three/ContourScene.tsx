import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { hillHeight, hillContours } from '@/lib/contours'
import { useReducedMotion } from '@/lib/hooks'
import { SceneFrame } from './SceneFrame'
import { Controls } from './Controls'

const SIZE = 3.4
const LEVELS = [40, 80, 120, 160, 200, 240, 280, 320, 360]

function useContourGeometry() {
  return useMemo(() => {
    const data = hillContours(LEVELS, 90)
    const normal: number[] = []
    const index: number[] = []
    data.forEach(({ level, segments }) => {
      const arr = level % 200 === 0 ? index : normal
      const y = (level / 420) * 0.92
      segments.forEach(({ a, b }) => {
        arr.push((a[0] - 0.5) * SIZE, y, (a[1] - 0.5) * SIZE)
        arr.push((b[0] - 0.5) * SIZE, y, (b[1] - 0.5) * SIZE)
      })
    })
    const make = (arr: number[]) => {
      const g = new THREE.BufferGeometry()
      g.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3))
      return g
    }
    return { normal: make(normal), index: make(index) }
  }, [])
}

function HillSurface() {
  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(SIZE, SIZE, 90, 90)
    g.rotateX(-Math.PI / 2)
    const pos = g.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const u = pos.getX(i) / SIZE + 0.5
      const v = pos.getZ(i) / SIZE + 0.5
      pos.setY(i, (hillHeight(u, v) / 420) * 0.92)
    }
    g.computeVertexNormals()
    return g
  }, [])

  return (
    <mesh geometry={geometry} position={[0, -0.002, 0]}>
      <meshStandardMaterial
        color="#153a33"
        roughness={0.95}
        metalness={0}
        transparent
        opacity={0.55}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}

function ContourGroup({
  progressRef,
  showLabels = true,
}: {
  progressRef?: React.MutableRefObject<number>
  showLabels?: boolean
}) {
  const group = useRef<THREE.Group>(null)
  const { normal, index } = useContourGeometry()
  const reduced = useReducedMotion()

  useFrame((_, delta) => {
    if (!group.current) return
    const p = progressRef?.current ?? 1
    const target = Math.max(0.0008, p)
    if (reduced) group.current.scale.y = target
    else group.current.scale.y += (target - group.current.scale.y) * Math.min(1, delta * 5)
  })

  return (
    <group ref={group} scale={[1, 0.001, 1]}>
      <HillSurface />
      <lineSegments geometry={normal}>
        <lineBasicMaterial color="#d8c19a" transparent opacity={0.72} />
      </lineSegments>
      <lineSegments geometry={index}>
        <lineBasicMaterial color="#f4f0e7" transparent opacity={0.95} />
      </lineSegments>
      {showLabels && (
        <>
          <Html position={[-0.58, 0.98, 0.12]} center distanceFactor={7} zIndexRange={[15, 15]}>
            <div className="pointer-events-none whitespace-nowrap rounded-full border border-sand/40 bg-forest/80 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.16em] text-sand backdrop-blur-sm">
              Summit · 397 m
            </div>
          </Html>
          <Html position={[0.18, 0.32, 1.19]} center distanceFactor={7} zIndexRange={[15, 15]}>
            <div className="pointer-events-none whitespace-nowrap rounded-full border border-cream/25 bg-forest/70 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.16em] text-cream/80 backdrop-blur-sm">
              120 m contour
            </div>
          </Html>
        </>
      )}
    </group>
  )
}

function StoryCamera({ progressRef }: { progressRef?: React.MutableRefObject<number> }) {
  useFrame(({ camera }, delta) => {
    const p = progressRef?.current ?? 0
    const ease = p * p * (3 - 2 * p)
    const target = new THREE.Vector3(
      THREE.MathUtils.lerp(0.02, 2.5, ease),
      THREE.MathUtils.lerp(5.2, 2.9, ease),
      THREE.MathUtils.lerp(0.02, 3.1, ease),
    )
    camera.position.lerp(target, Math.min(1, delta * 3.2))
    camera.lookAt(0, THREE.MathUtils.lerp(0.0, 0.25, ease), 0)
  })
  return null
}

export function ContourScene({
  progressRef,
  className,
  story = true,
  interactive = false,
  showLabels = true,
  label = 'Contour lines lifting from a flat map into a three-dimensional hill',
}: {
  progressRef?: React.MutableRefObject<number>
  className?: string
  story?: boolean
  interactive?: boolean
  showLabels?: boolean
  label?: string
}) {
  const reduced = useReducedMotion()
  return (
    <SceneFrame className={className} label={label}>
      {(frameloop) => (
        <Canvas
          dpr={[1, 1.6]}
          frameloop={frameloop}
          camera={{ position: [0.02, 5.2, 0.02], fov: 38, near: 0.1, far: 60 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            gl.toneMapping = THREE.ACESFilmicToneMapping
            gl.toneMappingExposure = 1.1
          }}
        >
          <ambientLight intensity={0.85} />
          <directionalLight position={[4, 6, 3]} intensity={1.5} color="#fff0d6" />
          <ContourGroup progressRef={progressRef} showLabels={showLabels} />
          {story && !reduced && <StoryCamera progressRef={progressRef} />}
          {interactive && (
            <Controls
              enablePan={false}
              minDistance={3.2}
              maxDistance={8}
              autoRotate
              autoRotateSpeed={0.4}
              target={[0, 0.2, 0]}
            />
          )}
        </Canvas>
      )}
    </SceneFrame>
  )
}
