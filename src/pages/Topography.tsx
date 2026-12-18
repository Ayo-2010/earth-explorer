import { ChapterHero, NextChapters } from '@/components/layout/ChapterHero'
import { Topography } from '@/components/sections/Topography'
import { ContourMap } from '@/components/sections/ContourMap'
import { SoilTopography } from '@/components/sections/SoilTopography'
import { SurfaceProcesses } from '@/components/sections/SurfaceProcesses'

export default function TopographyPage() {
  return (
    <>
      <ChapterHero
        index="Chapter 03"
        kicker="Topography"
        meta="Relief · slope · contours · processes"
        title={
          <>
            The shape of the <em className="display-italic text-sand">land.</em>
          </>
        }
        lede="Topography is the arrangement of Earth’s surface — its relief, slopes and outlines. Learn to read it in three dimensions, on a contour map, and down a single hillside."
        sections={[
          { id: 'reading', label: 'Reading the terrain', note: 'relief · slope · aspect' },
          { id: 'contours', label: 'Contour maps', note: 'lines of equal height' },
          { id: 'soil-topography', label: 'Soil & topography', note: 'the catena' },
          { id: 'processes', label: 'Surface processes', note: 'weathering · erosion · deposition' },
        ]}
      />

      <Topography />
      <ContourMap />
      <SoilTopography />
      <SurfaceProcesses />

      <NextChapters
        eyebrow="Where to next"
        heading="From reading the land to naming its forms."
        items={[
          {
            label: 'Chapter 04',
            title: 'Landforms',
            href: '/landforms',
            note: 'Eight repeating shapes — from mountains to deltas and coasts.',
          },
          {
            label: 'Hands-on',
            title: 'Learning Lab',
            href: '/learning-lab',
            note: 'Spin the terrain model and draw a transect across a hill.',
          },
          {
            label: 'Reference',
            title: 'Glossary',
            href: '/glossary',
            note: 'Relief, gradient, watershed, contour interval and more.',
          },
        ]}
      />
    </>
  )
}
