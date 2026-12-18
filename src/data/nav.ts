export interface MegaItem {
  label: string
  href: string
  description: string
}

export interface MegaMenu {
  id: 'earth' | 'soil' | 'topo'
  title: string
  href: string
  preview: 'globe' | 'layers' | 'soil' | 'contours' | 'peaks'
  items: MegaItem[]
}

export const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Planet Earth', href: '/earth', menu: 'earth' as const },
  { label: 'Soil Science', href: '/soil-science', menu: 'soil' as const },
  { label: 'Topography', href: '/topography', menu: 'topo' as const },
  { label: 'Landforms', href: '/landforms' },
  { label: 'Explore', href: '/learning-lab' },
]

export const MEGA_MENUS: MegaMenu[] = [
  {
    id: 'earth',
    title: 'Planet Earth',
    href: '/earth',
    preview: 'globe',
    items: [
      { label: 'Earth systems', href: '/earth#systems', description: 'Atmosphere, hydrosphere, geosphere and biosphere.' },
      { label: 'Inside the planet', href: '/earth#interior', description: 'Crust, mantle and the two cores.' },
      { label: 'The rock cycle', href: '/earth#rock-cycle', description: 'How igneous, sedimentary and metamorphic rocks transform.' },
      { label: 'Earth’s vital statistics', href: '/earth#facts', description: 'Dimensions, rotation and orbit.' },
      { label: 'Knowledge check', href: '/earth#quiz', description: 'Test what you have learned.' },
    ],
  },
  {
    id: 'soil',
    title: 'Soil Science',
    href: '/soil-science',
    preview: 'soil',
    items: [
      { label: 'What soil is', href: '/soil-science#what-is-soil', description: 'A living mixture of mineral, organic, water and air.' },
      { label: 'Soil composition', href: '/soil-science#composition', description: 'The idealised proportions of a mineral topsoil.' },
      { label: 'Soil formation', href: '/soil-science#formation', description: 'Parent material, climate, organisms, relief and time.' },
      { label: 'Horizons & profile', href: '/soil-science#profile', description: 'Read the layers from litter to bedrock.' },
      { label: 'Soil types', href: '/soil-science#types', description: 'Sand, silt, clay, loam and the texture triangle.' },
      { label: 'Properties & conservation', href: '/soil-science#properties', description: 'Physical, chemical and biological behaviour.' },
    ],
  },
  {
    id: 'topo',
    title: 'Topography',
    href: '/topography',
    preview: 'contours',
    items: [
      { label: 'Reading the terrain', href: '/topography#reading', description: 'Elevation, slope, aspect and relief.' },
      { label: 'Terrain explorer', href: '/topography#terrain', description: 'Watch a flat surface become a landscape.' },
      { label: 'Contour maps', href: '/topography#contours', description: 'Lift a flat map into three dimensions.' },
      { label: 'Soil & topography', href: '/topography#soil-topography', description: 'Why slope position changes soil.' },
      { label: 'Surface processes', href: '/topography#processes', description: 'Weathering, erosion and deposition.' },
    ],
  },
]

export interface SearchEntry {
  title: string
  description: string
  href: string
  group: string
  keywords?: string
}

export const SEARCH_INDEX: SearchEntry[] = [
  { title: 'Earth systems', description: 'The atmosphere, hydrosphere, geosphere and biosphere as one connected system.', href: '/earth#systems', group: 'Planet Earth', keywords: 'atmosphere hydrosphere geosphere biosphere spheres' },
  { title: 'Internal structure', description: 'Crust, mantle, liquid outer core and solid inner core.', href: '/earth#interior', group: 'Planet Earth', keywords: 'core mantle crust moho seismic' },
  { title: 'The rock cycle', description: 'Igneous, sedimentary and metamorphic rocks and the processes between them.', href: '/earth#rock-cycle', group: 'Planet Earth', keywords: 'igneous sedimentary metamorphic magma granite basalt marble slate' },
  { title: 'What is soil?', description: 'Soil as a dynamic natural body of minerals, organic matter, water, air and life.', href: '/soil-science#what-is-soil', group: 'Soil Science', keywords: 'soil definition composition' },
  { title: 'Soil composition', description: 'Approximate proportions of mineral matter, water, air and organic matter.', href: '/soil-science#composition', group: 'Soil Science', keywords: '45 25 5 mineral organic water air' },
  { title: 'Soil formation', description: 'The five soil-forming factors and a seven-stage formation sequence.', href: '/soil-science#formation', group: 'Soil Science', keywords: 'parent material climate organisms relief time weathering' },
  { title: 'Soil horizons', description: 'O, A, E, B, C and R horizons in a soil profile.', href: '/soil-science#profile', group: 'Soil Science', keywords: 'topsoil subsoil bedrock eluviation illuviation profile' },
  { title: 'Soil types', description: 'Sandy, clay, silty and loamy soils compared.', href: '/soil-science#types', group: 'Soil Science', keywords: 'sand clay silt loam texture triangle usda' },
  { title: 'Soil properties', description: 'Texture, structure, porosity, pH, CEC and soil biology.', href: '/soil-science#properties', group: 'Soil Science', keywords: 'porosity permeability ph cec bulk density organic matter' },
  { title: 'Soil conservation', description: 'Degradation and the practices that protect soil.', href: '/soil-science#conservation', group: 'Soil Science', keywords: 'erosion terracing cover crop mulching conservation' },
  { title: 'Terrain and landforms', description: 'A 3D landscape of ridges, valleys and plains.', href: '/topography#terrain', group: 'Topography', keywords: '3d terrain mountain valley plain elevation' },
  { title: 'Contour maps', description: 'How contour lines turn a flat map into terrain.', href: '/topography#contours', group: 'Topography', keywords: 'contour interval index slope map reading' },
  { title: 'Soil and topography', description: 'How slope position influences soil depth, moisture and erosion.', href: '/topography#soil-topography', group: 'Topography', keywords: 'catena slope erosion deposition runoff' },
  { title: 'Weathering, erosion and deposition', description: 'Three experiments in surface processes.', href: '/topography#processes', group: 'Topography', keywords: 'weathering erosion deposition water wind ice' },
  { title: 'Landform gallery', description: 'Mountains, hills, plateaus, plains, valleys, basins, deltas and coasts.', href: '/landforms#gallery', group: 'Landforms', keywords: 'mountain hill plateau plain valley basin delta coast' },
  { title: 'Learning lab', description: 'Six interactive tools for exploring soil, terrain and Earth.', href: '/learning-lab', group: 'Explore', keywords: 'tools simulator texture triangle profile terrain challenge' },
  { title: 'Glossary', description: 'Definitions of key Earth science and soil science terms.', href: '/glossary', group: 'Reference', keywords: 'terms definitions dictionary' },
  { title: 'References', description: 'The scientific sources behind the explanations.', href: '/references', group: 'Reference', keywords: 'sources nasa usgs fao bibliography' },
]
