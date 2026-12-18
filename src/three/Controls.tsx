import { OrbitControls } from '@react-three/drei'

/**
 * The installed drei typings omit several OrbitControls props (enablePan,
 * enableZoom, etc.) even though the runtime supports them. This thin alias
 * keeps the scene code readable without scattering casts.
 */
export const Controls = OrbitControls as unknown as React.ComponentType<Record<string, unknown>>
