export interface EarthSystem {
  id: 'atmosphere' | 'hydrosphere' | 'geosphere' | 'biosphere'
  name: string
  tagline: string
  description: string
  facts: { label: string; value: string }[]
  color: string
}

export const EARTH_SYSTEMS: EarthSystem[] = [
  {
    id: 'atmosphere',
    name: 'Atmosphere',
    tagline: 'The thin envelope of air',
    description:
      'A shallow ocean of gas held by gravity. It supplies oxygen, shields the surface from harsh radiation and meteoroids, and stores and moves heat and water around the planet. Almost all weather happens in its lowest layer.',
    facts: [
      { label: 'Composition', value: '78% N₂ · 21% O₂ · 0.93% Ar' },
      { label: 'Mass below 32 km', value: '≈ 99%' },
      { label: 'Weather layer', value: 'Troposphere · 0–12 km' },
    ],
    color: '#9DC7D8',
  },
  {
    id: 'hydrosphere',
    name: 'Hydrosphere',
    tagline: 'Every drop, frozen or free',
    description:
      'All of Earth’s water: oceans, rivers, lakes, groundwater, glaciers and atmospheric vapour. Water erodes rock, transports sediment, regulates temperature and makes life possible. The oceans cover about 71% of the surface.',
    facts: [
      { label: 'Ocean share', value: '≈ 96.5% of all water' },
      { label: 'Fresh water', value: '≈ 2.5%, mostly ice' },
      { label: 'Ocean coverage', value: '≈ 71% of surface' },
    ],
    color: '#315F79',
  },
  {
    id: 'geosphere',
    name: 'Geosphere',
    tagline: 'Rock, mineral and molten metal',
    description:
      'The solid Earth — crust, mantle and core — plus the rocks, minerals and landforms at its surface. Plate tectonics recycles the crust, builds mountains and drives earthquakes and volcanism.',
    facts: [
      { label: 'Mean radius', value: '6,371 km' },
      { label: 'Crust thickness', value: '≈ 5–70 km' },
      { label: 'Largest layer', value: 'Mantle · ≈ 84% by volume' },
    ],
    color: '#A66A42',
  },
  {
    id: 'biosphere',
    name: 'Biosphere',
    tagline: 'The living skin of the planet',
    description:
      'All living organisms and the organic matter they produce, from deep-sea microbes to forest canopies. Life alters the atmosphere, breaks down rock, builds soil and cycles carbon and nutrients between land, water and air.',
    facts: [
      { label: 'Described species', value: '≈ 1.5 million named' },
      { label: 'Estimated total', value: '≈ 8.7 million (estimate)' },
      { label: 'Oldest evidence of life', value: '≈ 3.5+ billion years' },
    ],
    color: '#82966A',
  },
]

export const PLANET_FACTS = [
  { label: 'Equatorial diameter', value: '12,756', unit: 'km' },
  { label: 'Polar diameter', value: '12,714', unit: 'km' },
  { label: 'Equatorial circumference', value: '40,075', unit: 'km' },
  { label: 'Mean radius', value: '6,371', unit: 'km' },
  { label: 'Sidereal rotation', value: '23h 56m', unit: '04s' },
  { label: 'Orbital period', value: '365.256', unit: 'days' },
  { label: 'Axial tilt', value: '23.44', unit: '°' },
  { label: 'Mean distance from Sun', value: '149.6', unit: 'million km' },
]

export interface EarthLayer {
  id: 'crust' | 'mantle' | 'outer-core' | 'inner-core'
  name: string
  depthLabel: string
  depthStart: number
  depthEnd: number
  state: string
  temperature: string
  composition: string
  summary: string
  detail: string
  fact: string
  color: string
  colorDeep: string
  radius: number
  stageTitle: string
  stageCopy: string
}

export const EARTH_LAYERS: EarthLayer[] = [
  {
    id: 'crust',
    name: 'Crust',
    depthLabel: '0 – 70 km',
    depthStart: 0,
    depthEnd: 70,
    state: 'Solid',
    temperature: '≈ 0 – 1,000 °C',
    composition: 'Silicate rock: basalt below the oceans, granite-rich rock beneath continents',
    summary: 'A brittle shell of rock, thinner than the skin of an apple relative to the whole planet.',
    detail:
      'The crust is divided into oceanic crust (about 5–10 km thick, mostly basalt) and continental crust (about 30–70 km thick, richer in silica). It is broken into tectonic plates that move a few centimetres per year. The boundary with the mantle beneath is the Mohorovičić discontinuity, or Moho.',
    fact: 'Oceanic crust is denser than continental crust — which is one reason continents stand higher.',
    color: '#8a6a4a',
    colorDeep: '#5c4632',
    radius: 1,
    stageTitle: 'The crust',
    stageCopy: 'A thin, broken shell of rock — and the only part of the planet we have ever touched.',
  },
  {
    id: 'mantle',
    name: 'Mantle',
    depthLabel: '70 – 2,890 km',
    depthStart: 70,
    depthEnd: 2890,
    state: 'Solid, but slowly flowing',
    temperature: '≈ 1,000 – 3,700 °C',
    composition: 'Silicate minerals rich in iron and magnesium, such as olivine and pyroxene',
    summary: 'The planet’s largest layer: hot rock that creeps like extremely stiff putty over geological time.',
    detail:
      'The mantle makes up roughly 84% of Earth’s volume. Although its rock is solid, at high temperature and pressure it deforms ductilely, allowing convection. These slow currents help drive plate tectonics and volcanism. The upper mantle and crust together form the lithosphere; beneath it lies the weaker asthenosphere.',
    fact: 'Mantle convection can move at roughly the same speed your fingernails grow — centimetres per year.',
    color: '#b4643d',
    colorDeep: '#7d3c25',
    radius: 0.86,
    stageTitle: 'The mantle',
    stageCopy: 'Hot silicate rock, solid yet able to flow. Its convection is the engine behind drifting continents.',
  },
  {
    id: 'outer-core',
    name: 'Outer core',
    depthLabel: '2,890 – 5,150 km',
    depthStart: 2890,
    depthEnd: 5150,
    state: 'Liquid',
    temperature: '≈ 3,700 – 4,500 °C',
    composition: 'Mostly liquid iron and nickel, with lighter elements mixed in',
    summary: 'A swirling ocean of liquid metal that generates Earth’s magnetic field.',
    detail:
      'Because the outer core is liquid, shear waves (S-waves) from earthquakes cannot pass through it — a key piece of evidence for its liquid state. Motion of the conducting liquid metal, driven by heat and rotation, produces the geodynamo that creates the magnetosphere.',
    fact: 'Without the magnetic field generated in the outer core, the solar wind would strip away much of the atmosphere.',
    color: '#e0903f',
    colorDeep: '#b05a1f',
    radius: 0.55,
    stageTitle: 'The outer core',
    stageCopy: 'Liquid iron and nickel. Its churning motion powers the magnetic field that shields the planet.',
  },
  {
    id: 'inner-core',
    name: 'Inner core',
    depthLabel: '5,150 – 6,371 km',
    depthStart: 5150,
    depthEnd: 6371,
    state: 'Solid',
    temperature: '≈ 5,400 °C',
    composition: 'Iron–nickel alloy, compressed to extraordinary density',
    summary: 'A solid metal sphere, kept solid by immense pressure despite temperatures near the Sun’s surface.',
    detail:
      'The inner core has a radius of about 1,220 km. Pressure there reaches roughly 330–360 gigapascals — millions of times atmospheric pressure — which holds the iron–nickel alloy solid at around 5,400 °C. It is thought to be slowly growing as the outer core cools and crystallises onto it.',
    fact: 'The inner core’s temperature is comparable to the surface of the Sun, yet it is solid because of pressure.',
    color: '#f4d9a0',
    colorDeep: '#d8a95a',
    radius: 0.2,
    stageTitle: 'The inner core',
    stageCopy: 'A solid sphere of iron and nickel, about 1,220 km in radius, under crushing pressure.',
  },
]

export const INTERIOR_STAGES = [
  {
    id: 'surface',
    label: 'Surface',
    depth: 0,
    temp: 15,
    title: 'We begin at the surface',
    copy: 'Everything we can see is a film of rock, water, soil and life wrapped around a 6,371 km radius planet.',
  },
  {
    id: 'crust',
    label: 'Crust',
    depth: 35,
    temp: 400,
    title: 'Into the crust',
    copy: 'The continental crust beneath your feet is typically 30–70 km thick. Oceanic crust is thinner still.',
  },
  {
    id: 'mantle',
    label: 'Mantle',
    depth: 1200,
    temp: 2000,
    title: 'The mantle',
    copy: 'Silicate rock, hot enough to flow. Convection here moves plates at the surface and feeds volcanoes.',
  },
  {
    id: 'outer-core',
    label: 'Outer core',
    depth: 3400,
    temp: 4200,
    title: 'A liquid metal ocean',
    copy: 'The boundary between solid mantle and liquid outer core lies about 2,890 km down. Here, S-waves disappear.',
  },
  {
    id: 'inner-core',
    label: 'Inner core',
    depth: 6100,
    temp: 5400,
    title: 'The centre',
    copy: 'At 5,150 km depth the metal freezes solid under immense pressure. The centre of the planet is about 6,371 km down.',
  },
]

export interface RockNode {
  id: 'magma' | 'igneous' | 'sediment' | 'sedimentary' | 'metamorphic'
  name: string
  subtitle: string
  color: string
  description: string
  examples: { name: string; note: string }[]
  keyIdea: string
}

export const ROCK_NODES: RockNode[] = [
  {
    id: 'magma',
    name: 'Magma',
    subtitle: 'Molten rock',
    color: '#C2552F',
    description:
      'Molten rock beneath the surface. When it cools, minerals crystallise in a predictable order, producing igneous rock. Magma that reaches the surface is called lava.',
    examples: [
      { name: 'Basaltic magma', note: 'Low silica, low viscosity, often flows easily' },
      { name: 'Granitic magma', note: 'High silica, viscous, often explosive' },
    ],
    keyIdea: 'Cooling rate controls crystal size: slow cooling deep underground gives coarse crystals; rapid cooling at the surface gives fine ones.',
  },
  {
    id: 'igneous',
    name: 'Igneous',
    subtitle: 'From cooling melt',
    color: '#76543A',
    description:
      'Rock formed when magma or lava solidifies. Intrusive igneous rocks cool slowly underground and have large crystals; extrusive rocks cool quickly at the surface and are fine-grained or glassy.',
    examples: [
      { name: 'Granite', note: 'Intrusive, coarse-grained, rich in quartz and feldspar' },
      { name: 'Basalt', note: 'Extrusive, fine-grained, common on the ocean floor' },
      { name: 'Obsidian', note: 'Volcanic glass formed by very rapid cooling' },
    ],
    keyIdea: 'Igneous rock is the parent of the other two families: any rock can melt, and any rock can be weathered.',
  },
  {
    id: 'sediment',
    name: 'Sediment',
    subtitle: 'Fragments in transit',
    color: '#D8C19A',
    description:
      'Loose particles produced by weathering, then eroded and transported by water, wind, ice or gravity. Particles may be sorted by size and rounded by abrasion before they come to rest.',
    examples: [
      { name: 'Gravel & sand', note: 'Coarse, often deposited by rivers' },
      { name: 'Silt & clay', note: 'Fine particles that settle in quiet water' },
      { name: 'Shell fragments', note: 'Biological debris that can form limestone' },
    ],
    keyIdea: 'Sediment is a temporary stage. Burial and mineral cement turn it into solid rock.',
  },
  {
    id: 'sedimentary',
    name: 'Sedimentary',
    subtitle: 'Layers turned to stone',
    color: '#A66A42',
    description:
      'Formed when sediment is buried, compacted and cemented, or when dissolved minerals precipitate. Sedimentary rocks preserve layers, fossils and evidence of past environments.',
    examples: [
      { name: 'Sandstone', note: 'Cemented sand grains; often porous' },
      { name: 'Limestone', note: 'Mostly calcium carbonate; often biogenic' },
      { name: 'Shale', note: 'Compacted clay and silt; breaks into thin layers' },
    ],
    keyIdea: 'Sedimentary rock forms at Earth’s surface — the only rock family that records surface conditions directly.',
  },
  {
    id: 'metamorphic',
    name: 'Metamorphic',
    subtitle: 'Changed by heat and pressure',
    color: '#456B4D',
    description:
      'Existing rock altered in the solid state by heat, pressure or chemically active fluids, usually deep in the crust or at a convergent plate boundary. Minerals recrystallise and often align.',
    examples: [
      { name: 'Marble', note: 'Metamorphosed limestone' },
      { name: 'Slate', note: 'Metamorphosed shale; splits into thin sheets' },
      { name: 'Gneiss', note: 'High-grade rock with distinct light and dark bands' },
    ],
    keyIdea: 'Metamorphism does not melt the rock. If it melts completely, the product is magma — and the cycle begins again.',
  },
]

export interface RockProcess {
  id: string
  name: string
  from: RockNode['id']
  to: RockNode['id']
  description: string
  detail: string
}

export const ROCK_PROCESSES: RockProcess[] = [
  {
    id: 'cooling',
    name: 'Cooling & crystallisation',
    from: 'magma',
    to: 'igneous',
    description: 'Magma loses heat and minerals crystallise.',
    detail:
      'As temperature falls, minerals crystallise in sequence. Slow cooling at depth allows large crystals to grow; rapid cooling at the surface produces fine-grained or glassy rock.',
  },
  {
    id: 'weathering',
    name: 'Weathering, erosion & deposition',
    from: 'igneous',
    to: 'sediment',
    description: 'Rock breaks down and particles are transported.',
    detail:
      'Physical, chemical and biological weathering break rock into fragments and dissolved ions. Water, wind, ice and gravity move the material, which settles when transport energy drops.',
  },
  {
    id: 'lithification',
    name: 'Compaction & cementation',
    from: 'sediment',
    to: 'sedimentary',
    description: 'Buried sediment is pressed and glued into rock.',
    detail:
      'Overburden squeezes grains closer together, expelling water. Minerals precipitated from groundwater — such as calcite or quartz — cement the grains into a coherent rock.',
  },
  {
    id: 'metamorphism',
    name: 'Heat & pressure',
    from: 'sedimentary',
    to: 'metamorphic',
    description: 'Burial or tectonic stress transforms the rock.',
    detail:
      'Increased temperature and pressure cause minerals to recrystallise without melting. New minerals and foliation can develop, producing slate from shale or marble from limestone.',
  },
  {
    id: 'melting',
    name: 'Melting',
    from: 'metamorphic',
    to: 'magma',
    description: 'Deep burial or tectonic heat melts the rock.',
    detail:
      'At sufficiently high temperature, rock melts to magma. Melting can also occur when pressure drops or water is added, as at subduction zones.',
  },
  {
    id: 'meta-igneous',
    name: 'Heat & pressure',
    from: 'igneous',
    to: 'metamorphic',
    description: 'Igneous rock can be metamorphosed directly.',
    detail:
      'Granite buried and deformed at depth becomes gneiss. The cycle is a network, not a one-way loop: any rock can take any pathway given the right conditions.',
  },
  {
    id: 'melt-sed',
    name: 'Melting',
    from: 'sedimentary',
    to: 'magma',
    description: 'Sedimentary rock can melt rather than metamorphose.',
    detail:
      'If sedimentary rock is carried deep enough, it may melt directly. The path depends on temperature, pressure and how long the rock is held there.',
  },
  {
    id: 'weather-meta',
    name: 'Weathering',
    from: 'metamorphic',
    to: 'sediment',
    description: 'Metamorphic rock exposed at the surface breaks down.',
    detail:
      'Uplift and erosion expose metamorphic rock. Weathering then produces new sediment, which may eventually become sedimentary rock.',
  },
]
