export type Question =
  | { id: string; type: 'mcq'; prompt: string; options: string[]; answer: number; explain: string }
  | { id: string; type: 'truefalse'; prompt: string; answer: boolean; explain: string }
  | { id: string; type: 'identify'; prompt: string; figure: string; options: string[]; answer: number; explain: string }
  | { id: string; type: 'match'; prompt: string; pairs: { left: string; right: string }[]; explain: string }

export interface Quiz {
  id: string
  title: string
  kicker: string
  questions: Question[]
}

export const QUIZZES: Quiz[] = [
  {
    id: 'planet',
    title: 'Reading the planet',
    kicker: '01 / THE PLANET',
    questions: [
      {
        id: 'p1',
        type: 'mcq',
        prompt: 'What is Earth’s mean radius?',
        options: ['3,471 km', '6,371 km', '12,742 km', '40,075 km'],
        answer: 1,
        explain: 'Earth’s mean radius is about 6,371 km. The equatorial diameter is 12,756 km, and 40,075 km is the equatorial circumference.',
      },
      {
        id: 'p2',
        type: 'mcq',
        prompt: 'Roughly what share of Earth’s surface is covered by water?',
        options: ['About 30%', 'About 50%', 'About 71%', 'About 95%'],
        answer: 2,
        explain: 'Oceans and other water bodies cover roughly 71% of Earth’s surface, which is why the planet is often called the blue planet.',
      },
      {
        id: 'p3',
        type: 'truefalse',
        prompt: 'Earth’s atmosphere is about 78% oxygen.',
        answer: false,
        explain: 'The atmosphere is about 78% nitrogen and 21% oxygen. Argon makes up about 0.93%, and carbon dioxide about 0.04%.',
      },
      {
        id: 'p4',
        type: 'identify',
        prompt: 'Which arrow marks the biosphere?',
        figure: 'spheres',
        options: ['A', 'B', 'C', 'D'],
        answer: 3,
        explain: 'Arrow D points to living organisms and their organic products — the biosphere. A marks the atmosphere, B the hydrosphere and C the solid geosphere.',
      },
    ],
  },
  {
    id: 'interior',
    title: 'Into the interior',
    kicker: '02 / INTERNAL STRUCTURE',
    questions: [
      {
        id: 'i1',
        type: 'mcq',
        prompt: 'Which layer of Earth is liquid?',
        options: ['The crust', 'The mantle', 'The outer core', 'The inner core'],
        answer: 2,
        explain: 'The outer core is liquid iron–nickel. Shear waves (S-waves) cannot pass through it, which is one of the key pieces of evidence for its liquid state.',
      },
      {
        id: 'i2',
        type: 'mcq',
        prompt: 'Which layer makes up the largest share of Earth’s volume?',
        options: ['Crust', 'Mantle', 'Outer core', 'Inner core'],
        answer: 1,
        explain: 'The mantle accounts for roughly 84% of Earth’s volume. It is solid rock that deforms and flows over geological time.',
      },
      {
        id: 'i3',
        type: 'truefalse',
        prompt: 'The inner core is solid because it is cooler than the outer core.',
        answer: false,
        explain: 'The inner core is actually hotter than much of the outer core. Immense pressure keeps the iron–nickel alloy solid despite the temperature.',
      },
      {
        id: 'i4',
        type: 'match',
        prompt: 'Match each layer with its depth range.',
        pairs: [
          { left: 'Crust', right: '0 – 70 km' },
          { left: 'Mantle', right: '70 – 2,890 km' },
          { left: 'Outer core', right: '2,890 – 5,150 km' },
          { left: 'Inner core', right: '5,150 – 6,371 km' },
        ],
        explain: 'These boundaries are approximate and vary laterally — the crust, in particular, is much thicker under continents than under oceans.',
      },
    ],
  },
  {
    id: 'rocks',
    title: 'The rock cycle',
    kicker: '03 / GEOLOGICAL PROCESSES',
    questions: [
      {
        id: 'r1',
        type: 'mcq',
        prompt: 'Marble forms when which rock is metamorphosed?',
        options: ['Granite', 'Limestone', 'Shale', 'Basalt'],
        answer: 1,
        explain: 'Marble is metamorphosed limestone. Shale becomes slate, and granite becomes gneiss under high-grade metamorphism.',
      },
      {
        id: 'r2',
        type: 'mcq',
        prompt: 'What turns loose sediment into sedimentary rock?',
        options: ['Melting and cooling', 'Compaction and cementation', 'Rapid cooling at the surface', 'Only heat and pressure'],
        answer: 1,
        explain: 'Burial compacts the sediment and mineral cements precipitated from groundwater bind the grains together.',
      },
      {
        id: 'r3',
        type: 'truefalse',
        prompt: 'The rock cycle always proceeds in one direction, from igneous to sedimentary to metamorphic.',
        answer: false,
        explain: 'The rock cycle is a network. Any rock type can melt, be weathered or be metamorphosed, and pathways can skip stages entirely.',
      },
      {
        id: 'r4',
        type: 'identify',
        prompt: 'Which specimen is basalt — a fine-grained extrusive igneous rock?',
        figure: 'rocks',
        options: ['A', 'B', 'C', 'D'],
        answer: 1,
        explain: 'Specimen B is basalt. It cools quickly at or near the surface, so crystals stay small and the rock looks dark and fine-grained. A is granite, C is marble and D is sandstone.',
      },
    ],
  },
  {
    id: 'soil',
    title: 'Soil systems',
    kicker: '04–07 / SOIL SCIENCE',
    questions: [
      {
        id: 's1',
        type: 'mcq',
        prompt: 'In an idealised mineral topsoil, which set of proportions is commonly used to illustrate composition?',
        options: ['45% mineral · 25% water · 25% air · 5% organic', '25% mineral · 45% water · 25% air · 5% organic', '60% mineral · 10% water · 25% air · 5% organic', '45% mineral · 45% water · 5% air · 5% organic'],
        answer: 0,
        explain: 'A commonly cited illustrative composition is about 45% mineral matter, 25% water, 25% air and 5% organic matter. Real soils vary widely.',
      },
      {
        id: 's2',
        type: 'mcq',
        prompt: 'Which is NOT one of the five main soil-forming factors?',
        options: ['Climate', 'Relief', 'Latitude', 'Time'],
        answer: 2,
        explain: 'The five factors are parent material, climate, organisms, relief and time. Latitude is not one of them, although it strongly influences climate.',
      },
      {
        id: 's3',
        type: 'identify',
        prompt: 'Which horizon is the pale, eluviated layer where clay and iron have been leached downward?',
        figure: 'profile',
        options: ['O horizon', 'A horizon', 'E horizon', 'B horizon'],
        answer: 2,
        explain: 'The E horizon is a zone of eluviation. It is pale because clay, iron and aluminium have been removed by percolating water.',
      },
      {
        id: 's4',
        type: 'truefalse',
        prompt: 'Soil forms quickly enough that erosion is not a serious concern on human timescales.',
        answer: false,
        explain: 'Soil formation is very slow — often centimetres per century or less. Erosion can remove that in a few seasons, which is why conservation matters.',
      },
    ],
  },
  {
    id: 'topography',
    title: 'Reading the land',
    kicker: '09–11 / TOPOGRAPHY',
    questions: [
      {
        id: 't1',
        type: 'mcq',
        prompt: 'On a topographic map, closely spaced contour lines indicate:',
        options: ['A gentle slope', 'A steep slope', 'A flat plain', 'A depression only'],
        answer: 1,
        explain: 'Closely spaced contours mean a large elevation change over a short horizontal distance — a steep slope.',
      },
      {
        id: 't2',
        type: 'mcq',
        prompt: 'A contour line forms a V where it crosses a stream. The V points:',
        options: ['Downstream', 'Upstream', 'North', 'Toward the sea'],
        answer: 1,
        explain: 'Contours bend upstream where they cross a valley, because the valley floor is lower than the surrounding land.',
      },
      {
        id: 't3',
        type: 'match',
        prompt: 'Match each term with its meaning.',
        pairs: [
          { left: 'Elevation', right: 'Height above a reference datum' },
          { left: 'Relief', right: 'Difference between highest and lowest points' },
          { left: 'Slope', right: 'Steepness of the surface' },
          { left: 'Aspect', right: 'Direction a slope faces' },
        ],
        explain: 'These four measurements describe terrain in complementary ways: position, range, steepness and orientation.',
      },
      {
        id: 't4',
        type: 'identify',
        prompt: 'Which marked location is a hill?',
        figure: 'contours',
        options: ['A', 'B', 'C', 'D'],
        answer: 0,
        explain: 'A sits inside closed contours whose values increase inward — a hill. B lies along a stream valley, C on closely spaced contours (a steep slope) and D on widely spaced contours (gentle ground).',
      },
    ],
  },
  {
    id: 'conservation',
    title: 'Protecting the ground',
    kicker: '14 / PROTECTING THE EARTH',
    questions: [
      {
        id: 'c1',
        type: 'mcq',
        prompt: 'Which practice most directly protects the soil surface from raindrop impact?',
        options: ['Deep ploughing', 'Mulching', 'Monoculture', 'Removing crop residues'],
        answer: 1,
        explain: 'Mulch absorbs raindrop energy, reduces evaporation and helps keep the surface stable and moist.',
      },
      {
        id: 'c2',
        type: 'mcq',
        prompt: 'Terracing is most useful on:',
        options: ['Flat plains', 'Steep slopes', 'Sandy deserts', 'Coastal beaches'],
        answer: 1,
        explain: 'Terraces break a long slope into shorter, flatter segments, reducing runoff velocity and trapping soil.',
      },
      {
        id: 'c3',
        type: 'truefalse',
        prompt: 'Eroded soil is simply lost from the landscape.',
        answer: false,
        explain: 'Eroded soil is transported and deposited somewhere else. The problem is that the place it leaves loses fertile topsoil, while the place it arrives may suffer sedimentation and pollution.',
      },
    ],
  },
]
