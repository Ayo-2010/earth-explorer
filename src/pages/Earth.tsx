import { ChapterHero, NextChapters } from '@/components/layout/ChapterHero'
import { Planet } from '@/components/sections/Planet'
import { Interior } from '@/components/sections/Interior'
import { RockCycle } from '@/components/sections/RockCycle'

export default function Earth() {
  return (
    <>
      <ChapterHero
        index="Chapter 01"
        kicker="Planet Earth"
        meta="Systems · interior · rock cycle"
        title={
          <>
            One planet, <em className="display-italic text-sand">many systems.</em>
          </>
        }
        lede="Earth is a single, connected machine: rock, water, air and life exchanging energy and matter for four and a half billion years."
        sections={[
          { id: 'systems', label: 'Earth systems', note: 'four spheres' },
          { id: 'interior', label: 'Inside the planet', note: 'crust to core' },
          { id: 'rock-cycle', label: 'The rock cycle', note: 'three rock families' },
          { id: 'facts', label: 'The measurements', note: 'vital statistics' },
        ]}
      />

      <Planet />
      <Interior />
      <RockCycle />

      <NextChapters
        eyebrow="Continue the journey"
        heading="From the whole planet to the ground beneath your feet."
        items={[
          {
            label: 'Chapter 02',
            title: 'Soil Science',
            href: '/soil-science',
            note: 'Where rock, climate and life meet in the thin skin at the surface.',
          },
          {
            label: 'Chapter 03',
            title: 'Topography',
            href: '/topography',
            note: 'Read the shape of the land in relief, slope and contours.',
          },
          {
            label: 'Reference',
            title: 'Glossary',
            href: '/glossary',
            note: 'Key terms from asthenosphere to weathering, defined plainly.',
          },
        ]}
      />
    </>
  )
}
