import { Hero } from '@/components/sections/Hero'
import { Planet } from '@/components/sections/Planet'
import { Interior } from '@/components/sections/Interior'
import { RockCycle } from '@/components/sections/RockCycle'
import { SoilIntro } from '@/components/sections/SoilIntro'
import { SoilFormation } from '@/components/sections/SoilFormation'
import { SoilProfile } from '@/components/sections/SoilProfile'
import { SoilTypes } from '@/components/sections/SoilTypes'
import { SoilProperties } from '@/components/sections/SoilProperties'
import { Topography } from '@/components/sections/Topography'
import { Landforms } from '@/components/sections/Landforms'
import { ContourMap } from '@/components/sections/ContourMap'
import { SoilTopography } from '@/components/sections/SoilTopography'
import { SurfaceProcesses } from '@/components/sections/SurfaceProcesses'
import { Conservation } from '@/components/sections/Conservation'

/**
 * The full guided journey: fourteen chapters from orbit to bedrock,
 * in the order they were written to be read.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <Planet />
      <Interior />
      <RockCycle />
      <SoilIntro />
      <SoilFormation />
      <SoilProfile />
      <SoilTypes />
      <SoilProperties />
      <Topography />
      <Landforms />
      <ContourMap />
      <SoilTopography />
      <SurfaceProcesses />
      <Conservation />
    </>
  )
}
