export interface SoilComponent {
  id: 'mineral' | 'water' | 'air' | 'organic'
  name: string
  percent: number
  color: string
  contains: string
  importance: string
  role: string
}

export const SOIL_COMPOSITION: SoilComponent[] = [
  {
    id: 'mineral',
    name: 'Mineral matter',
    percent: 45,
    color: '#A66A42',
    contains: 'Weathered rock fragments, sand, silt and clay particles, plus minerals such as quartz, feldspar and iron oxides.',
    importance: 'Provides the physical framework of soil and most of the mineral nutrients that plants take up.',
    role: 'Forms the skeleton of the soil, creating pore space and surfaces for water, air and nutrients to cling to.',
  },
  {
    id: 'water',
    name: 'Soil water',
    percent: 25,
    color: '#315F79',
    contains: 'Water held in pore spaces, carrying dissolved nutrients, salts and gases.',
    importance: 'Transports nutrients, supports microbial activity and sustains plants between rainfall events.',
    role: 'Dissolves and moves nutrients; too little causes drought stress, too much excludes air and suffocates roots.',
  },
  {
    id: 'air',
    name: 'Soil air',
    percent: 25,
    color: '#9DC7D8',
    contains: 'A mixture of gases in the pore space — generally less oxygen and more carbon dioxide than the atmosphere above.',
    importance: 'Roots and soil organisms need oxygen for respiration; gas exchange is essential for healthy soil.',
    role: 'Fills the pores not occupied by water. As water drains, air re-enters — the two trade places continuously.',
  },
  {
    id: 'organic',
    name: 'Organic matter',
    percent: 5,
    color: '#456B4D',
    contains: 'Plant and animal residues at every stage of decay, living roots, microbes and stable humus.',
    importance: 'Improves structure, holds water and nutrients, feeds soil life and stores carbon.',
    role: 'Binds mineral particles into aggregates and acts as a slow-release reservoir of nutrients.',
  },
]

export const WHY_SOIL = [
  { title: 'Food production', copy: 'Almost all food begins in soil. FAO estimates that about 95% of our food comes from soil.' },
  { title: 'Plant growth', copy: 'Soil anchors roots and supplies water, oxygen and dissolved nutrients.' },
  { title: 'Water filtration', copy: 'Soil and its organisms filter and break down pollutants as water moves through the profile.' },
  { title: 'Nutrient cycling', copy: 'Decomposers release nutrients from dead matter back into forms plants can use.' },
  { title: 'Carbon storage', copy: 'Soils hold more carbon than the atmosphere and all vegetation combined.' },
  { title: 'Habitat', copy: 'A single gram of soil can contain billions of microorganisms, plus mites, worms and insects.' },
  { title: 'Ecosystem stability', copy: 'Healthy soil supports vegetation, which in turn protects soil from erosion.' },
  { title: 'Construction & engineering', copy: 'Soil strength, drainage and shrink–swell behaviour determine how safely we can build.' },
]

export const FORMATION_FACTORS = [
  {
    id: 'parent',
    name: 'Parent material',
    number: '01',
    copy: 'The rock or sediment the soil develops from. Its minerals set the starting chemistry and texture: basalt weathers to clay-rich material, quartz sandstone to sand.',
    influence: 'Mineralogy · texture · pH · nutrient supply',
  },
  {
    id: 'climate',
    name: 'Climate',
    number: '02',
    copy: 'Temperature and moisture drive weathering, leaching, organic production and decomposition. Wet climates leach soluble materials downward; dry climates can accumulate salts.',
    influence: 'Weathering rate · leaching · organic matter · depth',
  },
  {
    id: 'organisms',
    name: 'Organisms',
    number: '03',
    copy: 'Plants, animals and microbes add organic matter, mix the soil, create pores and cycle nutrients. Roots and burrowing animals physically reorganise the profile.',
    influence: 'Organic matter · structure · nutrient cycling · mixing',
  },
  {
    id: 'relief',
    name: 'Relief (topography)',
    number: '04',
    copy: 'Slope and position in the landscape control water movement and erosion. Steep slopes shed water and soil; flat or low-lying positions receive and store them.',
    influence: 'Drainage · erosion · soil depth · moisture',
  },
  {
    id: 'time',
    name: 'Time',
    number: '05',
    copy: 'Soil formation is slow — often centimetres per century, and sometimes far less. Given enough time, a thin veneer of weathered rock becomes a deep, layered soil.',
    influence: 'Horizon development · depth · maturity',
  },
]

export interface FormationStage {
  id: number
  label: string
  title: string
  copy: string
  note: string
}

export const FORMATION_STAGES: FormationStage[] = [
  {
    id: 1,
    label: 'Parent rock',
    title: 'It begins with rock',
    copy: 'A body of rock or loose sediment is exposed at the surface. Its minerals and texture will shape everything that follows.',
    note: 'Parent material can be bedrock or transported sediment such as river alluvium, wind-blown loess or glacial till.',
  },
  {
    id: 2,
    label: 'Weathering',
    title: 'The rock begins to break',
    copy: 'Water freezes in cracks, roots pry fragments apart, and chemical reactions dissolve and alter minerals. Physical and chemical weathering work together.',
    note: 'Freeze–thaw, wetting and drying, dissolution, oxidation and hydrolysis are all at work.',
  },
  {
    id: 3,
    label: 'Fragments',
    title: 'A layer of mineral fragments',
    copy: 'Weathered fragments accumulate. Sand, silt and clay-sized particles provide the mineral skeleton of the future soil.',
    note: 'Smaller particles have far more surface area per gram — which is why clay holds water and nutrients so strongly.',
  },
  {
    id: 4,
    label: 'Pioneers',
    title: 'Life arrives',
    copy: 'Lichens, mosses, bacteria and pioneer plants colonise the surface, trapping moisture and beginning to add organic matter.',
    note: 'Pioneer species tolerate harsh conditions and accelerate soil development.',
  },
  {
    id: 5,
    label: 'Organic mixing',
    title: 'Organic matter accumulates',
    copy: 'Dead roots and litter are decomposed by microbes and mixed into the mineral layer, forming dark humus.',
    note: 'Earthworms and other soil animals move organic matter downward and create pores.',
  },
  {
    id: 6,
    label: 'Horizons',
    title: 'Water shapes the profile',
    copy: 'Rainwater percolates downward, carrying clay, iron and dissolved organic matter. Distinct layers — horizons — begin to form.',
    note: 'Leaching removes material from upper horizons and deposits it lower down.',
  },
  {
    id: 7,
    label: 'Mature soil',
    title: 'A developed soil profile',
    copy: 'Over centuries or millennia, a layered soil forms: organic matter at the surface, topsoil, subsoil, weathered parent material and bedrock below.',
    note: 'A mature profile can take thousands of years to develop — and can be lost to erosion far faster.',
  },
]

export interface SoilHorizon {
  id: 'O' | 'A' | 'E' | 'B' | 'C' | 'R'
  name: string
  depth: string
  top: number
  bottom: number
  color: string
  colorAlt: string
  composition: string
  importance: string
  characteristics: string[]
  life: string
}

export const SOIL_HORIZONS: SoilHorizon[] = [
  {
    id: 'O',
    name: 'O Horizon',
    depth: '0 – 5 cm',
    top: 0,
    bottom: 5,
    color: '#2C1E15',
    colorAlt: '#3A281B',
    composition: 'Fresh and decomposing leaf litter, twigs, moss and animal remains — organic matter dominates.',
    importance: 'Protects the soil surface, slows runoff, insulates against temperature extremes and feeds the food web below.',
    characteristics: ['Usually darkest layer', 'High organic matter', 'Loose and fibrous', 'Present in forests and grasslands, thin or absent in deserts'],
    life: 'Springtails, mites, fungi and bacteria begin the breakdown of litter here.',
  },
  {
    id: 'A',
    name: 'A Horizon',
    depth: '5 – 30 cm',
    top: 5,
    bottom: 30,
    color: '#3F2B1D',
    colorAlt: '#4B3322',
    composition: 'Mineral soil mixed with humus; the most biologically active layer, often called topsoil.',
    importance: 'Supplies most of the nutrients and water that plants use; the focus of most agricultural management.',
    characteristics: ['Dark colour from humus', 'Granular structure', 'Dense root networks', 'Most fertile layer in many soils'],
    life: 'Earthworms, roots, fungi and billions of bacteria per gram.',
  },
  {
    id: 'E',
    name: 'E Horizon',
    depth: '30 – 50 cm',
    top: 30,
    bottom: 50,
    color: '#8A7355',
    colorAlt: '#9B8262',
    composition: 'Eluviated layer: clay, iron and aluminium have been leached downward, leaving pale sand and silt.',
    importance: 'Records water movement through the profile; its presence indicates strong leaching.',
    characteristics: ['Paler than layers above and below', 'Not present in every soil', 'Common in forest soils', 'Often sandy or silty'],
    life: 'Fewer roots and organisms than the A horizon; mainly a passage zone for water.',
  },
  {
    id: 'B',
    name: 'B Horizon',
    depth: '50 – 100 cm',
    top: 50,
    bottom: 100,
    color: '#6B4327',
    colorAlt: '#7A4F30',
    composition: 'Subsoil where clay, iron, aluminium or calcium carbonate accumulate. Lower organic matter, more compact structure.',
    importance: 'Stores water and nutrients, supports deep roots and records long-term leaching.',
    characteristics: ['Blocky or prismatic structure', 'Often clay-enriched', 'Redder or browner than the A horizon', 'Slow water movement'],
    life: 'Deep roots, fungi and burrowing animals; fewer microorganisms than the topsoil.',
  },
  {
    id: 'C',
    name: 'C Horizon',
    depth: '100 – 150 cm',
    top: 100,
    bottom: 150,
    color: '#9A7D5C',
    colorAlt: '#A98C69',
    composition: 'Weathered parent material — partially altered rock or sediment with little organic matter.',
    importance: 'The transition between soil and bedrock; a reserve of minerals and the source of much soil material.',
    characteristics: ['Weak or absent structure', 'Rock fragments common', 'Little biological activity', 'May contain carbonate accumulations'],
    life: 'Sparse roots and microbes; mainly a zone of physical and chemical weathering.',
  },
  {
    id: 'R',
    name: 'R Horizon',
    depth: '150 cm +',
    top: 150,
    bottom: 180,
    color: '#4A4A44',
    colorAlt: '#3C3C37',
    composition: 'Consolidated bedrock — the unweathered foundation beneath the soil.',
    importance: 'Controls drainage and slope stability; its minerals eventually supply the soil above.',
    characteristics: ['Hard and coherent', 'Cannot be dug by hand', 'Roots and water move mainly through fractures', 'Depth to bedrock varies greatly'],
    life: 'Microbes can live in fractures, but this is not soil in the biological sense.',
  },
]

export interface SoilType {
  id: 'sandy' | 'clay' | 'silty' | 'loamy'
  name: string
  composition: { sand: number; silt: number; clay: number }
  color: string
  tagline: string
  description: string
  advantages: string[]
  limitations: string[]
  agriculture: string
  drainage: string
  particleSize: string
}

export const SOIL_TYPES: SoilType[] = [
  {
    id: 'sandy',
    name: 'Sandy Soil',
    composition: { sand: 85, silt: 10, clay: 5 },
    color: '#D9C49B',
    tagline: 'Large particles, large pores',
    description:
      'Dominated by sand-sized particles (0.05–2 mm). Pores are large, so water moves through quickly and air circulates freely. It warms early in spring and is easy to work.',
    advantages: ['Rapid drainage', 'Good aeration', 'Easy to cultivate', 'Warms quickly in spring'],
    limitations: ['Low water retention', 'Low nutrient retention', 'Prone to drought', 'Organic matter breaks down quickly'],
    agriculture: 'Suits drought-tolerant crops and deep-rooted plants; often needs irrigation and regular organic matter to improve retention.',
    drainage: 'Very rapid',
    particleSize: '0.05 – 2 mm',
  },
  {
    id: 'clay',
    name: 'Clay Soil',
    composition: { sand: 20, silt: 20, clay: 60 },
    color: '#7A4A2E',
    tagline: 'Fine particles, enormous surface area',
    description:
      'Rich in particles smaller than 0.002 mm. Clay minerals carry electrical charge and hold water and nutrients strongly, but the tiny pores drain slowly and can leave little air for roots.',
    advantages: ['High water retention', 'High nutrient retention', 'Holds organic matter', 'Can be very fertile when managed well'],
    limitations: ['Slow drainage', 'Poor aeration when wet', 'Hard when dry, sticky when wet', 'Easily compacted'],
    agriculture: 'Can be highly productive with careful timing of cultivation, drainage and organic matter management.',
    drainage: 'Slow',
    particleSize: '< 0.002 mm',
  },
  {
    id: 'silty',
    name: 'Silty Soil',
    composition: { sand: 10, silt: 80, clay: 10 },
    color: '#C9BDA6',
    tagline: 'Smooth, flour-like, moisture-holding',
    description:
      'Dominated by silt-sized particles (0.002–0.05 mm). It feels smooth and silky, holds more water than sand, and is often fertile — but fine particles can seal the surface and erode easily.',
    advantages: ['Good water retention', 'Often fertile', 'Smooth workable texture', 'Holds nutrients moderately well'],
    limitations: ['Prone to surface crusting', 'Easily eroded by water and wind', 'Can compact', 'Slow to warm in spring'],
    agriculture: 'Excellent for many crops where structure is protected; cover crops and careful tillage help prevent crusting and erosion.',
    drainage: 'Moderate',
    particleSize: '0.002 – 0.05 mm',
  },
  {
    id: 'loamy',
    name: 'Loamy Soil',
    composition: { sand: 40, silt: 40, clay: 20 },
    color: '#9E8052',
    tagline: 'A balanced mixture',
    description:
      'A roughly balanced blend of sand, silt and clay. Loam combines good drainage and aeration with useful water and nutrient retention, which is why it is often described as ideal for agriculture.',
    advantages: ['Balanced drainage and retention', 'Good structure', 'Supports diverse crops', 'Easy to manage'],
    limitations: ['Not a guarantee of fertility', 'Can still erode or compact', 'Requires organic matter to stay healthy', 'Quality varies widely'],
    agriculture: 'Often the most versatile texture for food production, though management — not texture alone — determines productivity.',
    drainage: 'Well drained',
    particleSize: 'Mixed sizes',
  },
]

export interface SoilProperty {
  name: string
  demo:
    | 'texture'
    | 'structure'
    | 'colour'
    | 'porosity'
    | 'permeability'
    | 'bulk'
    | 'water'
    | 'ph'
    | 'nutrients'
    | 'salinity'
    | 'cec'
    | 'organic'
    | 'microbes'
    | 'fauna'
    | 'decomposition'
  summary: string
  unit?: string
}

export const PROPERTY_GROUPS: { id: 'physical' | 'chemical' | 'biological'; label: string; intro: string; items: SoilProperty[] }[] = [
  {
    id: 'physical',
    label: 'Physical',
    intro: 'How soil behaves as a physical material: the size of its particles, how they cluster, and how water and air move through the spaces between them.',
    items: [
      { name: 'Texture', demo: 'texture', summary: 'The relative proportions of sand, silt and clay. Texture cannot be changed easily and controls much of the soil’s behaviour.' },
      { name: 'Structure', demo: 'structure', summary: 'How particles bind into aggregates. Good structure creates stable pores for air, water and roots.' },
      { name: 'Colour', demo: 'colour', summary: 'A visual clue to composition: dark colours often indicate organic matter; reds and yellows indicate iron oxides; greys can signal waterlogging.' },
      { name: 'Porosity', demo: 'porosity', summary: 'The proportion of the soil volume that is pore space, typically about 40–60% in many surface soils.' },
      { name: 'Permeability', demo: 'permeability', summary: 'The ease with which water moves through soil. Large, connected pores increase permeability.' },
      { name: 'Bulk density', demo: 'bulk', unit: 'g/cm³', summary: 'Dry soil mass per unit volume, including pores. Many mineral soils fall around 1.0–1.6 g/cm³; compaction raises it.' },
      { name: 'Water-holding capacity', demo: 'water', summary: 'The amount of water a soil can retain after excess has drained — strongly influenced by texture and organic matter.' },
    ],
  },
  {
    id: 'chemical',
    label: 'Chemical',
    intro: 'The invisible chemistry of soil: acidity, nutrient supply, salt concentration and the charged surfaces that hold nutrients against leaching.',
    items: [
      { name: 'Soil pH', demo: 'ph', summary: 'A measure of acidity or alkalinity. pH influences nutrient availability and the activity of soil organisms.' },
      { name: 'Nutrient availability', demo: 'nutrients', summary: 'The proportion of nutrients in forms plants can absorb — strongly affected by pH, moisture and organic matter.' },
      { name: 'Salinity', demo: 'salinity', unit: 'dS/m', summary: 'The concentration of soluble salts. High salinity can draw water out of roots and reduce growth.' },
      { name: 'Cation exchange capacity', demo: 'cec', unit: 'cmol(+)/kg', summary: 'The soil’s capacity to hold positively charged nutrients on clay and organic surfaces, preventing them from leaching away.' },
      { name: 'Organic matter', demo: 'organic', unit: '%', summary: 'Living and dead organic material. It fuels soil life and improves structure, water retention and nutrient supply.' },
    ],
  },
  {
    id: 'biological',
    label: 'Biological',
    intro: 'Soil is a living system. A single gram can contain billions of microorganisms, alongside fungi, worms and a food web of larger animals.',
    items: [
      { name: 'Microorganisms', demo: 'microbes', summary: 'Bacteria, archaea and fungi drive decomposition, nutrient cycling and many plant partnerships.' },
      { name: 'Earthworms', demo: 'fauna', summary: 'Earthworms ingest soil and organic matter, creating burrows and casts that improve aeration, infiltration and structure.' },
      { name: 'Fungi', demo: 'microbes', summary: 'Fungal hyphae bind soil particles and can extend far beyond roots, helping plants obtain water and nutrients.' },
      { name: 'Bacteria', demo: 'microbes', summary: 'Bacteria decompose organic matter and carry out transformations such as nitrogen fixation and nitrification.' },
      { name: 'Soil fauna', demo: 'fauna', summary: 'Mites, springtails, nematodes and larger animals shred litter, mix soil and regulate microbial populations.' },
      { name: 'Decomposition', demo: 'decomposition', summary: 'The breakdown of organic residues into simpler compounds and stable humus, releasing nutrients along the way.' },
    ],
  },
]

export const CONSERVATION = [
  { name: 'Contour farming', copy: 'Ploughing and planting across slopes rather than up and down, slowing runoff and trapping sediment.', icon: 'contour' },
  { name: 'Terracing', copy: 'Stepped earth or stone structures that shorten slope length and hold water and soil on steep land.', icon: 'terrace' },
  { name: 'Cover cropping', copy: 'Growing plants between main crops to protect the surface and keep living roots in the soil.', icon: 'cover' },
  { name: 'Crop rotation', copy: 'Alternating crops to interrupt pests and diseases and vary root depth and nutrient demand.', icon: 'rotation' },
  { name: 'Mulching', copy: 'A protective layer of organic material that reduces evaporation, moderates temperature and limits raindrop impact.', icon: 'mulch' },
  { name: 'Afforestation', copy: 'Establishing trees and shrubs to stabilise soil, build organic matter and slow runoff.', icon: 'forest' },
  { name: 'Conservation tillage', copy: 'Reducing or eliminating ploughing so residues remain on the surface and soil structure is protected.', icon: 'tillage' },
  { name: 'Controlled grazing', copy: 'Managing livestock numbers, timing and movement so vegetation can recover and soils are not compacted.', icon: 'grazing' },
]

export const DEGRADATION = [
  { name: 'Soil erosion', copy: 'Loss of topsoil by water, wind or tillage faster than it can form.' },
  { name: 'Desertification', copy: 'Land degradation in dry regions, often from overgrazing, deforestation and drought.' },
  { name: 'Soil pollution', copy: 'Contamination by heavy metals, pesticides, plastics, industrial chemicals or excess nutrients.' },
  { name: 'Salinisation', copy: 'Accumulation of soluble salts, often from irrigation without adequate drainage.' },
  { name: 'Nutrient depletion', copy: 'Removal of nutrients by harvests without replacement, reducing fertility.' },
  { name: 'Deforestation', copy: 'Removal of tree cover that exposes soil to rain and wind and disrupts water cycling.' },
  { name: 'Unsustainable land use', copy: 'Compaction, overgrazing, poor irrigation and urban sealing that exceed the land’s capacity to recover.' },
]
