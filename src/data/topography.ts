export interface Landform {
  id: string
  name: string
  category: string
  variant: 'mountains' | 'hills' | 'plateau' | 'plain' | 'valley' | 'basin' | 'delta' | 'coast'
  definition: string
  formation: string
  example: string
  stat: { label: string; value: string }
  note: string
}

export const LANDFORMS: Landform[] = [
  {
    id: 'mountains',
    name: 'Mountains',
    category: 'Tectonic & volcanic',
    variant: 'mountains',
    definition: 'Land that rises prominently above surrounding terrain, typically with steep slopes and high relief. There is no single universal height threshold; definitions vary by region and discipline.',
    formation: 'Most mountains form at convergent plate boundaries where crust is compressed and uplifted, or where volcanism builds new land. Erosion then sculpts the rising rock into ridges, peaks and valleys.',
    example: 'The Himalaya — formed by the collision of the Indian and Eurasian plates, and still rising.',
    stat: { label: 'Highest point on land', value: 'Mount Everest · 8,849 m' },
    note: 'Mountains are young in geological terms: uplift and erosion are in constant competition.',
  },
  {
    id: 'hills',
    name: 'Hills',
    category: 'Residual & tectonic',
    variant: 'hills',
    definition: 'Elevated land that is lower, less steep and generally more rounded than mountains. Like mountains, the distinction is partly conventional and varies between regions.',
    formation: 'Hills can form through uplift, volcanic activity, faulting, or the long erosion of higher terrain into rounded residuals.',
    example: 'The Chiltern Hills in England — a chalk escarpment softened by erosion.',
    stat: { label: 'Typical relief', value: 'Tens to a few hundred metres' },
    note: 'Rounded summits often reflect prolonged weathering and soil development rather than recent uplift.',
  },
  {
    id: 'plateau',
    name: 'Plateaus',
    category: 'Uplifted tableland',
    variant: 'plateau',
    definition: 'An elevated area with a relatively flat top and steep sides, often underlain by horizontal rock layers.',
    formation: 'Uplift of a broad region without intense folding, or repeated lava flows building a high flat surface. Rivers may then cut canyons into the edge.',
    example: 'The Colorado Plateau — layered sedimentary rock cut by the Grand Canyon.',
    stat: { label: 'Grand Canyon depth', value: 'Over 1,800 m' },
    note: 'Plateaus preserve long records of geological history in their layered cliffs.',
  },
  {
    id: 'plain',
    name: 'Plains',
    category: 'Depositional lowland',
    variant: 'plain',
    definition: 'Extensive areas of relatively level land with little relief, often formed on sediments or low-relief bedrock.',
    formation: 'Deposition of sediment by rivers, glaciers or wind; erosion of uplifted terrain to a low plain; or broad volcanic surfaces.',
    example: 'The Great Plains of North America — deep soils formed on loess, river and glacial deposits.',
    stat: { label: 'Soil', value: 'Often deep and fertile' },
    note: 'Plains are among the most intensively farmed landscapes on Earth.',
  },
  {
    id: 'valley',
    name: 'Valleys',
    category: 'Erosional',
    variant: 'valley',
    definition: 'An elongated low area between higher ground, usually followed by a river or occupied by a glacier.',
    formation: 'Rivers cut V-shaped valleys by downward erosion; glaciers widen and deepen them into U-shapes; tectonic faulting can also create valleys.',
    example: 'The Grand Canyon (river-cut) and Yosemite Valley (glacially sculpted).',
    stat: { label: 'Valley form', value: 'V-shaped = river · U-shaped = glacier' },
    note: 'Valley floors collect sediment, water and nutrients, making them attractive for settlement and farming.',
  },
  {
    id: 'basin',
    name: 'Basins',
    category: 'Structural depression',
    variant: 'basin',
    definition: 'A broad depression in the landscape, often drained by a river system and surrounded by higher ground.',
    formation: 'Tectonic subsidence, faulting, or erosion can create basins. Sediment often accumulates in the centre over long periods.',
    example: 'The Amazon Basin — a vast lowland drained by the Amazon River and its tributaries.',
    stat: { label: 'Amazon Basin', value: '≈ 6 million km²' },
    note: 'A drainage basin (watershed) is defined by topography: every drop of rain within it flows to the same outlet.',
  },
  {
    id: 'delta',
    name: 'Deltas',
    category: 'Depositional',
    variant: 'delta',
    definition: 'A low, often fan-shaped area of sediment deposited where a river enters a slower body of water such as a lake or sea.',
    formation: 'The river’s velocity drops abruptly at its mouth, so it can no longer carry its sediment load. Deposits build outward, splitting the flow into distributary channels.',
    example: 'The Nile Delta and the Ganges–Brahmaputra Delta.',
    stat: { label: 'Ganges–Brahmaputra', value: 'One of the largest deltas on Earth' },
    note: 'Deltas are fertile and densely populated, but vulnerable to subsidence, flooding and sea-level rise.',
  },
  {
    id: 'coast',
    name: 'Coastal landforms',
    category: 'Marine & depositional',
    variant: 'coast',
    definition: 'Landforms shaped by the interaction of land and sea: cliffs, beaches, spits, bars, lagoons and estuaries.',
    formation: 'Waves erode rock into cliffs and platforms; currents and tides transport sediment along the shore, building beaches and spits; rivers drown to form estuaries.',
    example: 'The chalk cliffs of the English Channel coast; the Curonian Spit on the Baltic Sea.',
    stat: { label: 'Coastline', value: 'Continually reshaped by waves and tides' },
    note: 'Coasts sit at the boundary between marine and terrestrial systems, so they respond quickly to change.',
  },
]

export const TOPO_CONCEPTS = [
  {
    id: 'elevation',
    name: 'Elevation',
    unit: 'metres above a datum',
    copy: 'Height above a reference surface, usually mean sea level. Elevation is a single number at a point; it says nothing about the surrounding shape.',
  },
  {
    id: 'slope',
    name: 'Slope',
    unit: 'degrees or %',
    copy: 'The steepness of the land surface: vertical change divided by horizontal distance. A 45° slope rises one metre for every metre travelled.',
  },
  {
    id: 'aspect',
    name: 'Aspect',
    unit: 'compass direction',
    copy: 'The direction a slope faces. Aspect controls how much sun a hillside receives, which affects temperature, evaporation, snowmelt and vegetation.',
  },
  {
    id: 'relief',
    name: 'Relief',
    unit: 'metres',
    copy: 'The difference in elevation between the highest and lowest points in an area. High relief means large elevation differences; low relief means a flatter landscape.',
  },
  {
    id: 'contours',
    name: 'Contours',
    unit: 'lines of equal elevation',
    copy: 'Lines joining points of equal elevation. Their spacing shows steepness, their shape shows landform, and their values let you read height from a flat map.',
  },
  {
    id: 'terrain',
    name: 'Terrain',
    unit: 'land surface',
    copy: 'The physical character of the land surface — its shape, slope, materials and drainage — considered together rather than as isolated features.',
  },
  {
    id: 'landform',
    name: 'Landform',
    unit: 'feature',
    copy: 'A recognisable feature of the land surface, such as a ridge, valley, plateau or delta, produced by tectonic, erosional or depositional processes.',
  },
]

export const SLOPE_POSITIONS = [
  {
    id: 'upper',
    name: 'Upper slope',
    label: '01',
    headline: 'Where soil leaves',
    depth: 'Often thinner',
    moisture: 'Drier — water drains away quickly',
    nutrients: 'Lower — mobile nutrients move downhill',
    process: 'Runoff and erosion dominate. Exposed rock may lie close to the surface on steep, actively eroding slopes.',
    note: 'Vegetation here often shows drought adaptation and strong root systems.',
    color: '#8A6A4A',
  },
  {
    id: 'middle',
    name: 'Middle slope',
    label: '02',
    headline: 'Where material moves',
    depth: 'Intermediate',
    moisture: 'Variable — a transition zone',
    nutrients: 'Moderate — material passes through',
    process: 'A transport zone: water and soil material move across and down the slope, with deposition occurring where the gradient eases.',
    note: 'This is often the most variable position along a catena.',
    color: '#76543A',
  },
  {
    id: 'lower',
    name: 'Lower slope',
    label: '03',
    headline: 'Where soil arrives',
    depth: 'Often deeper',
    moisture: 'Wetter — water accumulates',
    nutrients: 'Often higher — sediment and nutrients collect',
    process: 'Deposition dominates. Sediment eroded upslope accumulates here, and water may linger, creating deeper but sometimes poorly drained soils.',
    note: 'In dry regions, salts can also accumulate here — deposition is not always beneficial.',
    color: '#456B4D',
  },
]

export const PROCESS_GROUPS = [
  {
    id: 'weathering',
    name: 'Weathering',
    definition: 'The breakdown of rock in place, without transport. It prepares material for erosion and soil formation.',
    types: [
      { name: 'Physical', copy: 'Freeze–thaw, salt crystallisation, wetting and drying, and abrasion break rock into fragments without changing its chemistry.' },
      { name: 'Chemical', copy: 'Dissolution, oxidation and hydrolysis alter minerals. Water and acids are the main agents.' },
      { name: 'Biological', copy: 'Roots widen cracks, lichens produce weak acids, and burrowing organisms move and expose material.' },
    ],
    note: 'Weathering is not erosion: nothing has moved yet.',
  },
  {
    id: 'erosion',
    name: 'Erosion',
    definition: 'The detachment and transport of weathered material by a moving agent.',
    types: [
      { name: 'Water', copy: 'Raindrops, sheet flow, rills, gullies and rivers detach and carry particles. Water erosion is often the dominant soil-loss process.' },
      { name: 'Wind', copy: 'Most effective on dry, bare, fine-grained surfaces. It removes the finest and most nutrient-rich particles first.' },
      { name: 'Glacial', copy: 'Ice plucks and grinds bedrock, carrying a mixed load of rock fragments that is deposited when the ice melts.' },
      { name: 'Coastal', copy: 'Waves and currents erode cliffs and transport sediment along the shore.' },
    ],
    note: 'Vegetation and stable aggregates protect soil by reducing raindrop impact and slowing flow.',
  },
  {
    id: 'deposition',
    name: 'Deposition',
    definition: 'The laying down of transported material when the agent loses energy or the material can no longer be carried.',
    types: [
      { name: 'Sorting', copy: 'Coarser particles settle first, so deposits often become finer downstream. Poorly sorted deposits suggest short transport or glacial action.' },
      { name: 'River deposits', copy: 'Alluvium accumulates on floodplains and in deltas, building fertile, layered land.' },
      { name: 'Wind deposits', copy: 'Fine silt and sand form loess and dunes; loess can build deep, fertile soils.' },
      { name: 'Glacial deposits', copy: 'Till is deposited directly by ice; outwash is sorted by meltwater streams.' },
    ],
    note: 'Deposition is the other half of erosion — material is not lost, it is moved and stored somewhere else.',
  },
]

export const CONTOUR_RULES = [
  { rule: 'Closely spaced contours', meaning: 'Steep slope — elevation changes rapidly over a short horizontal distance.' },
  { rule: 'Widely spaced contours', meaning: 'Gentle slope — elevation changes slowly.' },
  { rule: 'Contours never cross', meaning: 'A point cannot have two elevations at once (except overhanging cliffs, which standard maps do not represent).' },
  { rule: 'Closed contours', meaning: 'A hill if values increase inward; a depression if they decrease inward (often marked with hachures).' },
  { rule: 'Contours crossing a stream', meaning: 'They form a V pointing upstream — the opposite direction to the water flow.' },
  { rule: 'Index contours', meaning: 'Every fifth contour is usually heavier and labelled with its elevation for easier reading.' },
]

export const CONTOUR_CHALLENGE = [
  {
    id: 'steep',
    prompt: 'Which pattern indicates the steepest slope?',
    options: ['Contours far apart', 'Contours close together', 'Contours forming a perfect circle', 'Contours following a river'],
    answer: 1,
    explain: 'Closely spaced contours mean elevation changes quickly over a short horizontal distance — a steep slope.',
  },
  {
    id: 'valley',
    prompt: 'A contour line crosses a stream as a V. Which way does the V point?',
    options: ['Downstream', 'Upstream', 'Always north', 'It depends on the contour interval'],
    answer: 1,
    explain: 'The V points upstream, toward higher elevation. Water flows out of the V, in the opposite direction.',
  },
  {
    id: 'closed',
    prompt: 'A closed contour loop with elevations decreasing inward most likely represents:',
    options: ['A hill', 'A depression', 'A vertical cliff', 'A river delta'],
    answer: 1,
    explain: 'Closed contours with lower values inside indicate a depression. If values increase inward, it is a hill.',
  },
]
