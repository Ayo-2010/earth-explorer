import { ChapterHero, NextChapters } from '@/components/layout/ChapterHero'
import { SoilIntro } from '@/components/sections/SoilIntro'
import { SoilFormation } from '@/components/sections/SoilFormation'
import { SoilProfile } from '@/components/sections/SoilProfile'
import { SoilTypes } from '@/components/sections/SoilTypes'
import { SoilProperties } from '@/components/sections/SoilProperties'
import { Conservation } from '@/components/sections/Conservation'

export default function SoilScience() {
  return (
    <>
      <ChapterHero
        index="Chapter 02"
        kicker="Soil Science"
        meta="Composition · formation · horizons · properties"
        title={
          <>
            The thin skin that <em className="display-italic text-sand">feeds the world.</em>
          </>
        }
        lede="Soil is where geology, climate and biology meet. Uncover what it is made of, how it forms over centuries, and why its health decides what can grow."
        sections={[
          { id: 'what-is-soil', label: 'What is soil?', note: 'a living system' },
          { id: 'composition', label: 'Composition', note: 'four ingredients' },
          { id: 'formation', label: 'How soil forms', note: 'five factors' },
          { id: 'profile', label: 'The soil profile', note: 'O to R horizons' },
          { id: 'types', label: 'Texture & types', note: 'sand · silt · clay' },
          { id: 'properties', label: 'Soil properties', note: 'physical to biological' },
          { id: 'conservation', label: 'Protecting the earth', note: 'degradation & care' },
        ]}
      />

      <SoilIntro />
      <SoilFormation />
      <SoilProfile />
      <SoilTypes />
      <SoilProperties />
      <Conservation />

      <NextChapters
        eyebrow="Where to next"
        heading="Soils follow the shape of the land."
        items={[
          {
            label: 'Chapter 03',
            title: 'Topography',
            href: '/topography',
            note: 'How relief, slope and aspect steer water, soil and life.',
          },
          {
            label: 'Hands-on',
            title: 'Learning Lab',
            href: '/learning-lab',
            note: 'Classify a soil texture, build a profile and simulate formation.',
          },
          {
            label: 'Reference',
            title: 'Glossary',
            href: '/glossary',
            note: 'Catena, cation exchange, eluviation and more — defined.',
          },
        ]}
      />
    </>
  )
}
