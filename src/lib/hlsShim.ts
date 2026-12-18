/**
 * Minimal stand-in for hls.js.
 *
 * The app never plays HLS video streams, but @react-three/drei's barrel entry imports
 * hls.js unconditionally for its VideoTexture helper. Aliasing it to this shim (see
 * vite.config.ts) keeps the unused streaming library out of the bundle.
 */
export const Events = {} as Record<string, string>

export default {
  isSupported: () => false,
}
