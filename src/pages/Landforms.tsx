import { ChapterHero, NextChapters } from '@/components/layout/ChapterHero'
import { Landforms } from '@/components/sections/Landforms'

export default function LandformsPage() {
  return (
    <>
      <ChapterHero
        index="Chapter 04"
        kicker="Landforms"
        meta="Tectonic · erosional · depositional"
        title={
          <>
            The shapes a planet <em className="display-italic text-sand">wears.</em>
          </>
        }
        lede="Mountains, plateaus, plains and deltas are the visible result of uplift, volcanism, erosion and deposition — a gallery of the forms that repeat across every continent."
        sections={[
          { id: 'landforms', label: 'Eight landforms', note: 'definition · formation · example' },
          { id: 'gallery', label: 'The gallery', note: 'eight illustrated plates' },
        ]}
      />

      <Landforms />

      <NextChapters
        eyebrow="Where to next"
        heading="Keep exploring the surface and what lies beneath."
        items={[
          {
            label: 'Chapter 03',
            title: 'Topography',
            href: '/topography',
            note: 'Read relief, slope and contours on the terrain model.',
          },
          {
            label: 'Hands-on',
            title: 'Learning Lab',
            href: '/learning-lab',
            note: 'Six interactive tools for soil, rock, terrain and time.',
          },
          {
            label: 'Reference',
            title: 'Glossary',
            href: '/glossary',
            note: 'Every key term in the atlas, in one searchable list.',
          },
        ]}
      />
    </>
  )
}
