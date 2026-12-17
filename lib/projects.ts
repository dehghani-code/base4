export type GalleryImage = {
  src: string;
  caption: string;
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  year: string;
  location: string;
  typology: string;
  status: string;
  area: string;
  cover: string;
  hero: string;
  summary: string;
  concept: string;
  description: string[];
  approach: string;
  materials: string[];
  gallery: GalleryImage[];
};

export const projects: Project[] = [
  {
    slug: 'private-residence',
    index: '01',
    title: 'Private Residence',
    year: '2023',
    location: 'Lahore, Pakistan',
    typology: 'Residential',
    status: 'Completed',
    area: '640 m²',
    cover: '/images/work-residence.jpg',
    hero: '/images/work-residence.jpg',
    summary:
      'A cantilevered concrete house that holds the garden, the water and the evening light in a single quiet frame.',
    concept:
      'A house conceived as two horizontal planes suspended above a reflecting pool — mass and void held in deliberate balance.',
    description: [
      'Set on a narrow plot in Lahore, the residence is organised as two stacked volumes that slide past one another. The lower volume is anchored in the ground and contains the family rooms, opening entirely to a walled garden. The upper volume floats above it, cantilevered four metres beyond the structural line, sheltering the terrace beneath.',
      'The house turns its back to the street and opens to the west, where the light is longest and the pool holds the sky. Interiors are finished in board-formed concrete, pale oak and honed stone, allowing the changing quality of daylight to become the principal material of the rooms.',
    ],
    approach:
      'Working with a local concrete contractor, the studio developed a bespoke formwork system so the walls read as a single continuous pour. Every opening was set before construction began; nothing was cut after the fact.',
    materials: [
      'Board-formed in-situ concrete',
      'Structural glazing with bronze mullions',
      'Pale European oak joinery',
      'Honed limestone flooring',
      'Blackened steel and brass hardware',
    ],
    gallery: [
      {
        src: '/images/hero.jpg',
        caption: 'The west elevation at dusk, with the pool holding the last light.',
      },
      {
        src: '/images/interior.jpg',
        caption: 'Living room opening to the terrace through a nine-metre sliding wall.',
      },
      {
        src: '/images/courtyard.jpg',
        caption: 'The garden court, framed by the concrete stair volume.',
      },
    ],
  },
  {
    slug: 'urban-house',
    index: '02',
    title: 'Urban House',
    year: '2022',
    location: 'Islamabad, Pakistan',
    typology: 'Residential',
    status: 'Completed',
    area: '410 m²',
    cover: '/images/work-urban-house.jpg',
    hero: '/images/work-urban-house.jpg',
    summary:
      'A compact city house built around a planted court, where concrete screens filter the street into soft, moving light.',
    concept:
      'A monolithic street facade conceals a series of courts, each one calibrated to a different hour of the day.',
    description: [
      'On a dense plot in Islamabad, the house presents a closed face to the road and dissolves internally into a sequence of courtyards. A deep concrete screen carries the full height of the elevation, casting a moving pattern of light across the interior floors.',
      'The plan is arranged around a central planted court, which brings daylight into the middle of the house and allows every principal room cross-ventilation. The material palette is deliberately narrow: concrete, timber, and the green of the garden.',
    ],
    approach:
      'The studio tested the screen geometry through a series of physical models, adjusting the depth of each fin until the light reached the required rooms at the required times of year.',
    materials: [
      'Precast concrete screen',
      'Thermally broken glazing',
      'Teak window and door joinery',
      'Terrazzo flooring',
      'Planting by Shahid Landscape Studio',
    ],
    gallery: [
      {
        src: '/images/courtyard.jpg',
        caption: 'The planted court, viewed from the entrance hall.',
      },
      {
        src: '/images/dining.jpg',
        caption: 'Dining room at the garden edge, morning light through the screen.',
      },
      {
        src: '/images/terrace.jpg',
        caption: 'The upper terrace, sheltered by the projecting concrete roof.',
      },
    ],
  },
  {
    slug: 'cultural-space',
    index: '03',
    title: 'Cultural Space',
    year: '2021',
    location: 'Dubai, UAE',
    typology: 'Cultural',
    status: 'Completed',
    area: '2,800 m²',
    cover: '/images/work-cultural.jpg',
    hero: '/images/work-cultural.jpg',
    summary:
      'A sculptural pavilion for exhibitions and performance, whose curved roof gathers visitors beneath a single continuous surface.',
    concept:
      'One sweeping roof, one continuous floor — a building that behaves as a landscape rather than an object.',
    description: [
      'Commissioned as a cultural pavilion for a new district in Dubai, the building folds a single concrete shell around a shaded public court. The roof lifts at two points to admit daylight and to frame the city beyond, while the underside carries the acoustic lining for performance.',
      'The interior is deliberately unprogrammed: a continuous floor that can hold exhibitions, lectures or quiet occupation. Movable partitions and a demountable stage allow the institution to reconfigure the space without altering the architecture.',
    ],
    approach:
      'The shell was developed with a parametric model and fabricated using a repeated modular formwork, which kept the curve economical without flattening it. Daylight studies drove every opening.',
    materials: [
      'Sprayed concrete shell',
      'Patinated brass cladding at the entrances',
      'Acoustic timber lining',
      'Polished concrete floor with aggregate',
      'Sandblasted glass balustrades',
    ],
    gallery: [
      {
        src: '/images/facade.jpg',
        caption: 'The shell seen from the approach plaza.',
      },
      {
        src: '/images/atrium.jpg',
        caption: 'Interior volume, with the roof lifting to admit light.',
      },
      {
        src: '/images/concrete-detail.jpg',
        caption: 'Junction between the shell and the glazed entrance.',
      },
    ],
  },
  {
    slug: 'monolith-pavilion',
    index: '04',
    title: 'Monolith Pavilion',
    year: '2020',
    location: 'Muscat, Oman',
    typology: 'Pavilion',
    status: 'Completed',
    area: '180 m²',
    cover: '/images/concrete-detail.jpg',
    hero: '/images/concrete-detail.jpg',
    summary:
      'A single-room pavilion in the Omani desert, cut from one continuous concrete volume to hold shade, water and silence.',
    concept:
      'A solid mass with three openings: one for the sun, one for the view, one for the body.',
    description: [
      'The pavilion is a study in subtraction. A rectangular concrete mass is cut by three openings — a horizontal slot to the east, a framed view to the mountains, and a full-height threshold to a shallow reflecting pool.',
      'The interior is a single room with no furniture beyond a stone bench. The floor is flush with the pool, so the water reads as an extension of the room. At midday, the eastern slot throws a blade of light across the rear wall.',
    ],
    approach:
      'Built off-site as three precast segments and assembled in a single week, the pavilion was designed to minimise disturbance to the desert floor.',
    materials: [
      'Precast concrete, sandblasted finish',
      'Cast-in-situ floor slab',
      'Local granite bench',
      'Recessed linear lighting',
      'Gravel and native planting',
    ],
    gallery: [
      {
        src: '/images/cta-pavilion.jpg',
        caption: 'The pavilion roof against the late sky.',
      },
      {
        src: '/images/stair.jpg',
        caption: 'Interior stair to the viewing platform.',
      },
      {
        src: '/images/landscape.jpg',
        caption: 'Approach through the desert garden.',
      },
    ],
  },
  {
    slug: 'house-on-the-ridge',
    index: '05',
    title: 'House on the Ridge',
    year: '2019',
    location: 'Karachi, Pakistan',
    typology: 'Residential',
    status: 'Completed',
    area: '520 m²',
    cover: '/images/courtyard.jpg',
    hero: '/images/courtyard.jpg',
    summary:
      'A long, low house following the line of the ridge, opening its full length to the sea air.',
    concept:
      'A single storey stretched along the contour, so that every room shares the same horizon.',
    description: [
      'The site falls steeply to the south, with an uninterrupted view to the Arabian Sea. Rather than stack the programme, the studio spread it along the ridge in a single bar, allowing every room to face the water and catch the prevailing breeze.',
      'A deep veranda runs the full length of the house, shaded by a projecting concrete roof. The veranda is the real living room: it mediates between the interiors and the landscape and keeps the house cool without mechanical cooling for most of the year.',
    ],
    approach:
      'The structural grid was set out to avoid cutting the ridge, and all excavation spoil was reused to form the terraced garden below the house.',
    materials: [
      'In-situ concrete frame',
      'Lime-rendered blockwork',
      'Reclaimed teak shutters',
      'Kota stone flooring',
      'Native coastal planting',
    ],
    gallery: [
      {
        src: '/images/terrace.jpg',
        caption: 'The veranda, looking south to the sea.',
      },
      {
        src: '/images/landscape.jpg',
        caption: 'The house from the terraced garden.',
      },
      {
        src: '/images/interior.jpg',
        caption: 'Living room with the veranda beyond.',
      },
    ],
  },
  {
    slug: 'atelier-04',
    index: '06',
    title: 'Atelier 04',
    year: '2018',
    location: 'Dubai, UAE',
    typology: 'Workplace',
    status: 'Completed',
    area: '950 m²',
    cover: '/images/facade.jpg',
    hero: '/images/facade.jpg',
    summary:
      'A workshop and studio building for a furniture maker, organised around a double-height model hall.',
    concept:
      'A working building: raw structure left exposed, and every surface able to take a mark.',
    description: [
      'Atelier 04 was designed for a furniture workshop that needed to display finished pieces without turning the workshop into a showroom. The plan separates making from showing with a single concrete wall, punctured by two large openings.',
      'The model hall is double height, top-lit, and used for prototyping. Offices and a small library occupy a mezzanine above the entrance, looking down into the making space.',
    ],
    approach:
      'The building was delivered as a shell and core, with the studio designing the fit-out as a set of robust, movable elements rather than fixed rooms.',
    materials: [
      'Exposed concrete structure',
      'Galvanised steel mezzanine',
      'Plywood and OSB fittings',
      'Sealed concrete floors',
      'Industrial pendant lighting',
    ],
    gallery: [
      {
        src: '/images/model.jpg',
        caption: 'Model workshop, with the mezzanine above.',
      },
      {
        src: '/images/stair.jpg',
        caption: 'Steel stair to the mezzanine library.',
      },
      {
        src: '/images/atrium.jpg',
        caption: 'Top-lit model hall.',
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.slice(0, 3);
}

export function getRelatedProjects(slug: string, count = 3): Project[] {
  const currentIndex = projects.findIndex((project) => project.slug === slug);
  const ordered = [...projects.slice(currentIndex + 1), ...projects.slice(0, currentIndex)];
  return ordered.slice(0, count);
}

export function getNextProject(slug: string): Project {
  const currentIndex = projects.findIndex((project) => project.slug === slug);
  return projects[(currentIndex + 1) % projects.length];
}
