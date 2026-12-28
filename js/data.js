// All site content lives here. Replace the placeholders as the real projects come in:
// - projects: title, year, discipline, summary, details, specs, media (images + videos), topics
// - topics: the nodes of the concept matrix (edges below tie related topics together)
// - skills: level 1 = introduced, 2 = proficient, 3 = expert
// - about: paragraphs and facts
// A media item with `src: null` draws a placeholder frame at its aspect ratio.

// The concept matrix's Markov chain (js/markov.js). With no endpoint, clicks are counted in each
// visitor's own browser only. Deploy server/chain-worker.js and put its URL here to pool clicks
// across everyone who visits.
export const CHAIN = { endpoint: '' };

export const PERSON = {
  name: 'Cristina Nevelits',
  location: 'Los Angeles, CA',
  resume: 'assets/resume.pdf'   // drop the PDF here
};

// Concept-map topics, grouped by field. `id`s are what projects and edges refer to.
export const GROUPS = {
  fabrication: { label: 'Fabrication' },
  computation: { label: 'Computation' },
  structure: { label: 'Structure' },
  electronics: { label: 'Electronics' },
  representation: { label: 'Representation' },
  research: { label: 'Research' }
};

export const TOPICS = [
  { id: 'robotic-fab', label: 'Robotic fabrication', group: 'fabrication' },
  { id: 'isf', label: 'Incremental sheet forming', group: 'fabrication' },
  { id: 'clay-printing', label: 'Clay 3D printing', group: 'fabrication' },
  { id: 'toolpaths', label: 'Toolpath programming', group: 'fabrication' },
  { id: 'dfm', label: 'DFM', group: 'fabrication' },
  { id: 'material', label: 'Material behavior', group: 'fabrication' },

  { id: 'parametric', label: 'Parametric design', group: 'computation' },
  { id: 'grasshopper', label: 'Rhino + Grasshopper', group: 'computation' },

  { id: 'clt', label: 'Mass timber / CLT', group: 'structure' },
  { id: 'framing', label: 'Framing + floor plates', group: 'structure' },
  { id: 'facade', label: 'Façade systems', group: 'structure' },
  { id: 'structure', label: 'Structural systems', group: 'structure' },
  { id: 'building-systems', label: 'Building systems', group: 'structure' },

  { id: 'embedded', label: 'Embedded firmware', group: 'electronics' },
  { id: 'pcb', label: 'PCB prototyping', group: 'electronics' },
  { id: 'electronics', label: 'Electronics', group: 'electronics' },
  { id: 'sensing', label: 'Sensing + haptics', group: 'electronics' },
  { id: 'control', label: 'Control systems', group: 'electronics' },
  { id: 'cybernetics', label: 'Cybernetics', group: 'electronics' },

  { id: 'cad', label: 'CAD + documentation', group: 'representation' },
  { id: 'drawings', label: 'Technical drawings', group: 'representation' },
  { id: 'rendering', label: 'Real-time rendering', group: 'representation' },

  { id: 'research', label: 'Research', group: 'research' }   // tied to every project, and to no other topic
];

// Topic-to-topic links (the map's skeleton).
export const EDGES = [
  // Cybernetics: feedback between a system, its sensing and its control
  ['cybernetics', 'control'], ['cybernetics', 'sensing'],
  // Fabrication
  ['robotic-fab', 'toolpaths'], ['robotic-fab', 'clay-printing'], ['robotic-fab', 'isf'], ['isf', 'toolpaths'], ['robotic-fab', 'dfm'], ['toolpaths', 'grasshopper'],
  ['clay-printing', 'material'], ['material', 'dfm'], ['parametric', 'grasshopper'], ['parametric', 'facade'],
  // Structure + building systems
  ['structure', 'clt'], ['structure', 'framing'], ['clt', 'framing'], ['building-systems', 'structure'],
  ['building-systems', 'facade'], ['framing', 'facade'],
  // Electronics
  ['electronics', 'embedded'], ['electronics', 'pcb'], ['electronics', 'sensing'], ['electronics', 'control'],
  ['control', 'embedded'], ['pcb', 'dfm'],
  // Representation
  ['drawings', 'cad'], ['drawings', 'building-systems'], ['rendering', 'cad']
];

// Placeholder projects. Titles, text and media are stand-ins until the real work is added.
// Each project's `media` is a list of { type: 'image' | 'video', src, poster, aspect, group, caption }.
// Videos autoplay (muted, looping). Captions show only when an item is opened full screen.
// `wide: true` spans two columns in the grid, `full: true` the whole width.
const placeholderMedia = n => {
  const cap = (k, kind) => `${n}.${String(k).padStart(2, '0')} · Placeholder ${kind}. The caption says what it shows, how it was made and what it measured.`;
  const plan = [
    ['video', 'Overview', '16 / 9', { full: true }],
    ['image', 'Process', '4 / 3'], ['image', 'Process', '4 / 3'], ['image', 'Process', '4 / 3'],
    ['image', 'Process', '3 / 4'], ['image', 'Process', '4 / 3', { wide: true }],
    ['image', 'Prototypes', '1 / 1'], ['image', 'Prototypes', '1 / 1'], ['video', 'Prototypes', '1 / 1'],
    ['image', 'Results', '16 / 9', { wide: true }], ['image', 'Results', '4 / 3'],
    ['image', 'Results', '4 / 3'], ['image', 'Results', '4 / 3']
  ];
  return plan.map(([type, group, aspect, extra = {}], i) => ({ type, src: null, poster: null, aspect, group, caption: cap(i + 1, type), ...extra }));
};
const project = (id, title, year, discipline, topics) => ({
  id, title, year, discipline, topics,
  summary: 'Placeholder description. Two or three short paragraphs on the problem, the method and the measured result.',
  details: 'Placeholder. What was built, the tools and processes used, and what the tests showed.',
  specs: [['Role', 'Placeholder'], ['Tools', 'Placeholder'], ['Duration', 'Placeholder'], ['Team', 'Placeholder']],
  media: placeholderMedia(id.slice(1))
});
// Media for a real project: [file, type, group, caption, extra] → items under assets/projects/<id>/.
// Aspect ratios are read from the exported files.
const media = (id, list) => list.map(([file, type, aspect, group, caption, extra = {}]) => ({
  type, aspect, group, caption, ...extra,
  src: `assets/projects/${id}/${file}`,
  poster: type === 'video' ? `assets/projects/${id}/${file.replace(/\.mp4$/, '-poster.jpg')}` : null
}));

const ALL_PROJECTS = [
  {
    id: "p01",
    title: "Architectural Technologies Pt. 1",
    year: "2026",
    discipline: "Robotic fabrication · Electronics · DFM",
    topics: [
      "robotic-fab",
      "isf",
      "toolpaths",
      "clt",
      "framing",
      "parametric",
      "electronics",
      "embedded",
      "pcb",
      "sensing",
      "control",
      "dfm",
      "research",
    ],  
    summary:
      "A two-part independent project in a studio on embedded intelligence: a wearable that answers a rising heart rate with a calming, heartbeat-like vibration, then a CLT building generated by a design app, with robotically formed aluminium façade panels.",
    details: [
      "The MS Architectural Intelligence Studio runs in two continuous halves across two semesters. In the first, each student develops a wearable or portable product with embedded intelligence that addresses an issue in the contemporary city, working through the full stack from hardware to interface. In the second, the project scales up: the product’s brand becomes the client for an R&D centre and flagship store in Los Angeles, designed through a platform-based workflow and built in mass timber and reclaimed materials. The product’s commitments become the building’s brief.",
      "My first half asked how a wearable could create a sense of safety rather than only warn of danger, starting from how women experience the city at night. Drawing on traditional jewelry and on research into rhythmic, heartbeat-like touch as a way to regulate anxiety, I built a wearable that reads the pulse and, when it rises, answers with a slow vibration haptic response that is controlled through set parameters. The electronics go from breadboard to a KiCad carrier board around a XIAO ESP32-C6, a MAX30102 pulse sensor and DRV2605L haptic drivers, with Arduino firmware and a SwiftUI app over BLE to show live BPM and control the response. The housing is modular, 3D-printed jewelry modeled in Rhino8.",
      "In the second half, I built an app that used a LiDAR point cloud of the site as a spatial reference for generating the building massing. Instead of starting with a stack of floor plates, I represented each program space as a translucent 3D ellipsoid. Each run had a seed so I could reproduce a layout, subdivide larger spaces into smaller ellipsoids, and compare how different arrangements settled within the same site and program rules and parameters I set up. I adapted boids rules to govern how the volumes moved: related programs pulled toward one another, while a separation rule kept them from collapsing into the same space. Slight overlaps let neighboring volumes touch and created in-between pockets, but no volume was meant to disappear inside another. A quietness gradient helped separate louder public activity from quieter programs, while specific adjacency rules kept spaces like the loading dock close to the freight elevator. The stair and elevator cores and the basement stayed fixed as the rest of the massing moved around them.Tilted discs cut atriums, pockets and a grand stair through CLT floor plates while rules keep every stair landing on solid floor and every door and floor area reachable. Floor plans, sections, axonometrics and line drawings are exported straight from the model. For the envelope I used robotic incremental sheet forming on an ABB arm: a single rounded tool presses clamped aluminium sheet down along a programmed toolpath, pass by pass, into ribbed, stepped and faceted façade panels.",
    ],
    specs: [
      [
        "Studio",
        "MS Architectural Intelligence Studio, Embodied (DS1711/DS4000), SCI-Arc",
      ],
      ["Instructor", "M. Casey Rehm"],
      ["Advisors", "Garrett Santos, Paul Sutherlin (Nike Innovation); Michael Boldt (robotic fabrication)"],
      [
        "Fabrication",
        "ABB industrial robot, single-point incremental forming tool, aluminium sheet in a clamping frame",
      ],
      [
        "Electronics",
        "XIAO ESP32-C6, MAX30102 pulse sensor, DRV2605L haptic drivers, SwiftUI app over BLE",
      ],
      ["Team", "Independent"],
    ],
    cover: "assets/projects/p01/wearable-xray.jpg", // hover image: the inverted see-through wearable
    media: media("p01", [
      [
        "forming-ribs.mp4",
        "video",
        "16 / 9",
        "Overview",
        "The forming tool tracing the ribbed panel, pressing the aluminium a little deeper on each pass.",
        { full: true },
      ],
      [
        "soma-title.mp4",
        "video",
        "1280 / 704",
        "Overview",
        "SOMA: the wearable in the hand, seen through its shell, beside its jewelry-like disc cover.",
        { full: true },
      ],
      [
        "wearable-discs.jpg",
        "image",
        "1796 / 2400",
        "Wearable",
        "Close-up of the disc cover: overlapping rounded discs over the housing.",
      ],
      [
        "components.mp4",
        "video",
        "16 / 9",
        "Electronics",
        "The parts of the wearable: the XIAO ESP32-C6 between the MAX30102 pulse sensor and a DRV2605L haptic driver.",
        { full: true },
      ],
      [
        "wiring-breadboard.jpg",
        "image",
        "3 / 2",
        "Electronics",
        "The same circuit laid out on the breadboard.",
        { wide: true },
      ],
      [
        "breadboard-held.jpg",
        "image",
        "4 / 3",
        "Electronics",
        "The breadboard prototype, held in the hand.",
      ],
      [
        "breadboard.jpg",
        "image",
        "4 / 3",
        "Electronics",
        "The breadboard circuit: two DRV2605L haptic drivers and the MAX30102 pulse sensor wired to the ESP32-C6.",
        { full: true },
      ],
      [
        "kicad-board.jpg",
        "image",
        "2196 / 1394",
        "Electronics",
        "KiCad layout of the carrier board (USB only, fit check rev A): headers for the MAX30102 and DRV2605L either side of the ESP32-C6, with power-hold jumpers.",
        { full: true },
      ],
      [
        "wearable-xray.jpg",
        "image",
        "2400 / 1552",
        "Electronics",
        "See-through view of the wearable in the hand: the boards, sensor and wiring inside the shell, and the jewelry-like discs that cover it.",
        { full: true },
      ],
      [
        "forming-test.mp4",
        "video",
        "16 / 9",
        "Robotic forming",
        "An early forming test on a small sheet.",
        { wide: true },
      ],
      [
        "robot-overview.jpg",
        "image",
        "3 / 4",
        "Robotic forming",
        "The ABB arm over the clamping frame.",
      ],
      [
        "forming-facets.mp4",
        "video",
        "16 / 9",
        "Robotic forming",
        "Forming the faceted panel: the tool steps down across the diamond facets, with a band of ribs already formed beside it.",
        { wide: true },
      ],
      [
        "forming-panel-wide.jpg",
        "image",
        "4 / 3",
        "Robotic forming",
        "The arm over a panel mid-forming: two rows of stepped ribs and the diamond facets taking shape in the clamped sheet.",
        { wide: true },
      ],
      [
        "panel-finished.jpg",
        "image",
        "4 / 3",
        "Results",
        "A finished panel in its frame: stepped ribs and deep facets across the sheet.",
        { full: true },
      ],
      [
        "stepped-ribs.jpg",
        "image",
        "4 / 3",
        "Results",
        "Stepped ribs, each formed as a series of shallow descents.",
        { wide: true },
      ],
      [
        "facet-detail.jpg",
        "image",
        "3 / 4",
        "Results",
        "A deep facet, with the toolpath lines visible across the formed surface.",
      ],
      [
        "panel-textures.jpg",
        "image",
        "2400 / 1806",
        "Results",
        "Formed aluminium surfaces side by side: facets, ribs and dimpled fields from different toolpaths.",
        { wide: true },
      ],
      [
        "final-presentation.jpg",
        "image",
        "1800 / 2400",
        "Final presentation",
        "The final review setup: the two formed panels mounted on the cladding mock-up, beside the wearable prototypes and the presentation screen.",
        { full: true },
      ],
      [
        "final-panel-front.jpg",
        "image",
        "1448 / 1086",
        "Final presentation",
        "The two formed aluminium panels together, the diagonal ribs running across both sheets.",
        { wide: true },
      ],
      [
        "final-panel-angle.jpg",
        "image",
        "1087 / 1446",
        "Final presentation",
        "The cladding mock-up at an angle: formed panels over a cement board base on a timber frame.",
      ],
      [
        "final-panel-elevation.jpg",
        "image",
        "887 / 1774",
        "Final presentation",
        "The mock-up in elevation, with the panels hung from aluminium clips above the cement board.",
      ],
      [
        "final-panel-details.jpg",
        "image",
        "1254 / 1254",
        "Final presentation",
        "Details of the mock-up: stepped ribs, panel clips, fixings, the timber frame and the toolpath texture on the formed surface.",
      ],
      [
        "site-scan-axon.jpg",
        "image",
        "16 / 9",
        "Site LiDAR pointcloud + CLT structural app",
        "The LiDAR point cloud of the site, the spatial reference the app generates the massing within.",
        { full: true },
      ],
      [
        "site-scan-plan.jpg",
        "image",
        "16 / 9",
        "Site LiDAR pointcloud + CLT structural app",
        "The same scan in plan: the street, the courtyard lawn and the surrounding buildings.",
        { wide: true },
      ],
      [
        "site-scan-street.jpg",
        "image",
        "2400 / 1562",
        "Site LiDAR pointcloud + CLT structural app",
        "The point cloud along the street front, in perspective.",
        { full: true },
      ],
      [
        "model-orbit.mp4",
        "video",
        "1600 / 1112",
        "Site LiDAR pointcloud + CLT structural app",
        "Orbiting the generated model: tilted CLT discs held between the stair and lift cores, over the column grid below.",
        { full: true },
      ],
      [
        "render-orbit.mp4",
        "video",
        "1440 / 1028",
        "Renders",
        "The rendered building orbited inside the site scan: frosted curtain wall, CLT discs and the metal-clad core.",
        { full: true },
      ],
      [
        "render-street.jpg",
        "image",
        "2400 / 1502",
        "Renders",
        "Street elevation at dusk: the curtain wall lit from inside, with the discs read through it.",
        { full: true },
      ],
      [
        "render-axon.jpg",
        "image",
        "2400 / 1502",
        "Renders",
        "Axonometric render in its block: the glowing floors, roof openings and the perforated metal core.",
        { wide: true },
      ],
      [
        "render-night.jpg",
        "image",
        "1440 / 960",
        "Renders",
        "Night axonometric: the roof skylight and the lit floors behind the glass.",
      ],
      [
        "render-section.jpg",
        "image",
        "1440 / 960",
        "Renders",
        "Long section render: the discs cut by the floors, with the neighbouring buildings as point cloud.",
        { wide: true },
      ],
      [
        "render-elevation.jpg",
        "image",
        "1261 / 726",
        "Renders",
        "Elevation render from the app: the curtain wall over the open ground floor, beside the metal core.",
      ],
      [
        "interior-atrium.jpg",
        "image",
        "2400 / 1600",
        "Interiors",
        "Inside an atrium: curved CLT discs rise through the floors around a red feature wall.",
        { full: true },
      ],
      [
        "interior-figures.jpg",
        "image",
        "2400 / 1600",
        "Interiors",
        "Figures behind the frosted channel glass.",
        { wide: true },
      ],
      [
        "interior-vitrines.jpg",
        "image",
        "1536 / 1024",
        "Interiors",
        "Jewelry vitrines under a disc passing overhead.",
      ],
      [
        "interior-blue.jpg",
        "image",
        "2400 / 1498",
        "Interiors",
        "A disc wall, a skylight and the klein-blue feature wall.",
        { wide: true },
      ],
      [
        "interior-stair.jpg",
        "image",
        "1536 / 1024",
        "Interiors",
        "The grand stair rising between CLT discs.",
      ],
      [
        "line-01.jpg",
        "image",
        "4 / 3",
        "Line drawings",
        "Axonometric line drawing: the glazed CLT building with skylights and roof garden.",
        { native: true },
      ],
      [
        "line-02.jpg",
        "image",
        "4 / 3",
        "Line drawings",
        "Long elevation: the discs and grand stair seen through the glazing, with the stair core and level datums.",
        { native: true },
      ],
      [
        "line-03.jpg",
        "image",
        "4 / 3",
        "Line drawings",
        "Short elevation, with the stair core and roof trees.",
        { native: true },
      ],
      [
        "line-04.jpg",
        "image",
        "4 / 3",
        "Line drawings",
        "The opposite long elevation.",
        { native: true },
      ],
      [
        "line-05.jpg",
        "image",
        "4 / 3",
        "Line drawings",
        "Short section: the floor plates cut by tilted discs, with the stair passing between them.",
        { native: true },
      ],
      [
        "line-06.jpg",
        "image",
        "4 / 3",
        "Line drawings",
        "Long section through the floor plates, discs and stairs, down to the basement level.",
        { native: true },
      ],
      [
        "axon-01.jpg",
        "image",
        "4 / 3",
        "Axons + elevations",
        "Wireframe axonometric of the CLT disc building: tilted discs carve atriums through the floor plates, held between the stair core and the column grid.",
        { full: true },
      ],
      [
        "axon-02.jpg",
        "image",
        "4 / 3",
        "Axons + elevations",
        "A second axonometric, from the opposite corner: the stair core and the grand stair threading through the discs.",
        { native: true },
      ],
      [
        "elevation-long.jpg",
        "image",
        "4 / 3",
        "Axons + elevations",
        "Long elevation in wireframe: discs above the ground-floor plinth, with the grand stair rising between them.",
        { native: true },
      ],
      [
        "elevation-short.jpg",
        "image",
        "4 / 3",
        "Axons + elevations",
        "Short elevation in wireframe, with level lines and the stair core.",
        { native: true },
      ],
      [
        "plans-seeds.mp4",
        "video",
        "16 / 9",
        "Floor plan studies",
        "The six plans regenerated seed by seed: the discs move and the openings, pockets and stair follow.",
        { full: true },
      ],
      [
        "floorplan-01.jpg",
        "image",
        "4 / 3",
        "Floor plan studies",
        "Plan study, first floor: openings to the atriums below (A1, A2), pockets P1–P3, the grand stair rising from L1, and both core entrances.",
        { native: true },
      ],
      [
        "floorplan-02.jpg",
        "image",
        "4 / 3",
        "Floor plan studies",
        "Plan study: two four-storey atriums (A1, A2), pocket P6, and the grand stair rising to the roof.",
        { native: true },
      ],
      [
        "floorplan-03.jpg",
        "image",
        "4 / 3",
        "Floor plan studies",
        "Plan study: atriums A1 and A2 cut through the floor plate, with the grand stair to L3.",
        { native: true },
      ],
      [
        "floorplan-04.jpg",
        "image",
        "4 / 3",
        "Floor plan studies",
        "Plan study: atriums A1 and A2, pockets P4 and P5, and the grand stair to L2.",
        { native: true },
      ],
      [
        "floorplan-05.jpg",
        "image",
        "4 / 3",
        "Floor plan studies",
        "Plan study, ground floor: openings below, pockets P1–P3, the grand stair and both core entrances.",
        { native: true },
      ],
      [
        "floorplan-06.jpg",
        "image",
        "4 / 3",
        "Floor plan studies",
        "The floor plate with its column grid and core, before any openings are cut.",
        { native: true },
      ],
    ]),
  },
  {
    id: "p02",
    title: "Construction Documentation (CD)",
    year: "2026",
    discipline: "Construction documents · BIM",
    topics: [
      "drawings",
      "cad",
      "structure",
      "building-systems",
      "facade",
      "framing",
      "clt",
      "research",
    ],
    summary:
      "Palmetto, a mixed-use market and workplace on an urban lot in Los Angeles, taken from design to a coordinated construction-document set in Revit: a 41-sheet package covering code, life safety, accessibility, building systems and envelope detailing.",
    details:
      "Working as a four-person team, we built a single BIM model and documented a Type II-A building of 46,601 sq ft over four storeys and a basement, mixing market, office and residential (B, M, R-2) occupancies. The set runs from zoning and floor-area calculations, life-safety and accessibility diagrams to plans, reflected ceiling plans, elevations, building and wall sections, a ventilated FRP rainscreen system, exterior details, enlarged egress-stair and accessible-bathroom drawings, schedules, and a whole-building carbon and energy analysis.",
    specs: [
      ["Course", "AS3140 Advanced Project Delivery, SCI-Arc"],
      ["Instructors", "Kerenza Harris, Pavel Getov, Joe D’Oria"],
      ["Tools", "Revit 2026, Rhino, Revit energy and carbon analysis"],
      ["Team", "Group of 4"],
      ["Building", "Type II-A · 4 storeys + basement · 46,601 sq ft · 52 ft"],
    ],
    cover: "assets/projects/p02/cover-facade-system.jpg", // A-5.1 Façade System, drawing only (no title block)
    // Whole sheets, two per row, in set order (layout: 'sheets').
    layout: "sheets",
    media: media("p02", [
      [
        "sheets/01.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · G-0.0 · Cover Sheet",
      ],
      [
        "sheets/02.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · G-0.1 · Renderings",
      ],
      [
        "sheets/03.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · G-1.0 · Drawing Index, Project Information, Location Plan",
      ],
      [
        "sheets/04.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · G-2.0 · General Notes",
      ],
      [
        "sheets/05.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · G-3.0 · Abbreviations, Symbols, Notes",
      ],
      [
        "sheets/06.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · G-4.1 · Accessibility Diagrams",
      ],
      [
        "sheets/07.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · G-4.2 · Accessibility Diagrams",
      ],
      [
        "sheets/08.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · G-4.3 · Accessibility Diagrams",
      ],
      [
        "sheets/09.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · G-4.4 · Accessibility Diagrams",
      ],
      [
        "sheets/10.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · G-4.5 · Accessibility Diagrams",
      ],
      [
        "sheets/11.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · G-4.6 · Accessibility Diagrams",
      ],
      [
        "sheets/12.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · LS.102 · Life Safety Diagram, Second Floor Plan",
      ],
      [
        "sheets/13.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · A.0.0 · Energy Model Analysis (Title 24)",
      ],
      [
        "sheets/14.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · A-0.1 · Wall Types",
      ],
      [
        "sheets/15.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · A-0.5 · Site Plan",
      ],
      [
        "sheets/16.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · A-1.0 · Parking Floor Plan",
      ],
      [
        "sheets/17.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · A-1.1 · First Floor Plan",
      ],
      [
        "sheets/18.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · A-1.2 · Second Floor Plan",
      ],
      [
        "sheets/19.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · A-1.3 · Third Floor Plan",
      ],
      [
        "sheets/20.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · A-1.4 · Fourth Floor Plan",
      ],
      [
        "sheets/21.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · A-1.5 · Roof Plan",
      ],
      [
        "sheets/22.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · A-2.1 · Reflected Ceiling Plan, First Floor",
      ],
      [
        "sheets/23.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · A-2.2 · Reflected Ceiling Plan, Second Floor",
      ],
      [
        "sheets/24.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · A-2.3 · Reflected Ceiling Plan, Third Floor",
      ],
      [
        "sheets/25.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · A-2.4 · Reflected Ceiling Plan, Fourth Floor",
      ],
      [
        "sheets/26.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · A-3.1 · South Building Elevation",
      ],
      [
        "sheets/27.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · A-3.2 · North Building Elevation",
      ],
      [
        "sheets/28.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · A-3.3 · East Building Elevation",
      ],
      [
        "sheets/29.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · A-3.4 · West Building Elevation",
      ],
      [
        "sheets/30.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · A-4.1 · Longitudinal Building Section",
      ],
      [
        "sheets/31.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · A-4.2 · Cross Building Section",
      ],
      [
        "sheets/32.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · A-4.3 · Cross Building Section 2",
      ],
      [
        "sheets/33.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · A-4.5 · Wall Sections",
      ],
      [
        "sheets/34.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · A-4.6 · Wall Sections",
      ],
      [
        "sheets/35.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · A-5.1 · Façade System",
      ],
      [
        "sheets/36.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · A-6.0 · Schedules",
      ],
      [
        "sheets/37.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · A-6.1 · Exterior Details",
      ],
      [
        "sheets/38.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · A-6.2 · Exterior Details",
      ],
      [
        "sheets/39.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · A-6.3 · Exterior Details",
      ],
      [
        "sheets/40.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · A-7.1 · Enlarged Exit Stair",
      ],
      [
        "sheets/41.jpg",
        "image",
        "1400 / 1000",
        "Drawing set",
        "Palmetto · A-7.2 · Enlarged Accessible Bathroom",
      ],
    ]),
  },
  {
    id: "p03",
    title: "Purifying Façades x Studio RAP",
    year: "2026",
    discipline: "Computational design · 3D ceramic printing",
    topics: [
      "clay-printing",
      "robotic-fab",
      "grasshopper",
      "parametric",
      "facade",
      "toolpaths",
      "research",
    ],
    summary:
      "Ocean Wave Ceramic Façade: my concept for a living façade on the Santa Monica Public Library, chosen as the project idea the workshop team developed with Studio RAP and carried from façade scale down to two full-size, robotically 3D-printed ceramic tiles.",
    details:
      "The brief fixed a series of 120 mm transparent tubes in which algae grow and circulate; the ceramic had to be designed around them. I wrote the proposal and designed the geometry: the wave concept abstracts the shifting surface of the Pacific into a field of parametrically varied tiles, generated by a Grasshopper script I built, where scale, frequency, seed, amplitude and wave sharpness can be tuned while the tile backs stay flat for mounting. The tubes are recessed into the field so the assembly reads as one surface. The team took my design through three scales, the overall façade, a 1.5 × 1.5 m fragment around the tubes, and two adjacent tiles, which we printed in clay on the robot and then glazed.",
    specs: [
      [
        "Role",
        "Concept and proposal; tile geometry designed with Grasshopper scripting",
      ],
      ["Workshop", "Purifying Façade, SCI-Arc × Studio RAP (Rotterdam)"],
      ["Instructor", "Lucas Ter Hall, Studio RAP"],
      ["Tools", "Rhino + Grasshopper, robotic clay extrusion, glazing"],
      ["Scales", "Façade · 1.5 × 1.5 m fragment · two full-size tiles"],
    ],
    cover: "assets/projects/p03/print-layers.jpg", // hover image: the sliced toolpath layers
    media: media("p03", [
      [
        "tiles-offset.jpg",
        "image",
        "4 / 3",
        "Overview",
        "The two glazed tiles facing the camera, one set in front of the other, showing the wave relief in depth.",
        { full: true },
      ],
      [
        "library-facade.jpg",
        "image",
        "1814 / 867",
        "Design",
        "The proposal at building scale: the wave-tile façade and algae tubes across the upper façade of the Santa Monica Public Library.",
        { full: true },
      ],
      [
        "facade-render.jpg",
        "image",
        "2400 / 1637",
        "Design",
        "My façade-fragment render: the wave-tile field wraps the 120 mm algae tubes, which sit recessed in vertical channels.",
        { full: true },
      ],
      [
        "grasshopper.jpg",
        "image",
        "2600 / 1240",
        "Design",
        "Part of my Grasshopper script: bounding mass, offset surfaces and divisions that build each tile from the wave field.",
        { full: true },
      ],
      [
        "print-layers.jpg",
        "image",
        "4 / 3",
        "Design",
        "Sliced print layers for the two tiles: the contours the robot extrudes, layer by layer, to build the wave relief.",
        { full: true },
      ],
      [
        "extrusion.mp4",
        "video",
        "16 / 9",
        "Robotic printing",
        "Clay extruding from the robot’s nozzle, layer by layer.",
        { wide: true },
      ],
      [
        "print-pair-robot.jpg",
        "image",
        "3 / 4",
        "Robotic printing",
        "The two tiles printed side by side, still wet, beneath the extruder.",
      ],
      [
        "print-greenware.jpg",
        "image",
        "4 / 3",
        "Robotic printing",
        "Greenware before firing: the wave folds across both tiles so the rhythm carries from one to the next.",
        { wide: true },
      ],
      [
        "print-cells.jpg",
        "image",
        "3 / 4",
        "Robotic printing",
        "A fresh print from above, showing the internal cell structure.",
      ],
      [
        "tiles-pair.jpg",
        "image",
        "4 / 3",
        "Results",
        "The finished pair, glazed and fired, set side by side as on the façade.",
        { wide: true },
      ],
      [
        "tiles-stacked.jpg",
        "image",
        "3 / 4",
        "Results",
        "Stacked vertically, the fold continues across the joint between the two tiles.",
      ],
      [
        "tiles-two-glazes.jpg",
        "image",
        "4 / 3",
        "Results",
        "Two glaze finishes compared: an even blue, and one where the clay shows through along the print lines.",
        { wide: true },
      ],
      [
        "glaze-seam.jpg",
        "image",
        "3 / 4",
        "Results",
        "Close-up of the joint: printed layers and the glaze pooling in the folds.",
      ],
      [
        "tiles-cells.jpg",
        "image",
        "4 / 3",
        "Results",
        "The open tops show the internal cells that stiffen each printed wall.",
        { wide: true },
      ],
      [
        "glaze-layers.jpg",
        "image",
        "3 / 4",
        "Results",
        "Detail of the layer lines under glaze, the characteristic texture of 3D-printed ceramic.",
      ],
      [
        "tile-closeup.jpg",
        "image",
        "4 / 3",
        "Results",
        "A single tile up close: crests catch the light while the glaze darkens in the hollows.",
        { full: true },
      ],
    ]),
  },
  {
    id: "p04",
    title: "Design Development (DD)",
    year: "2026",
    discipline: "Design development · Building systems",
    topics: [
      "drawings",
      "structure",
      "building-systems",
      "framing",
      "facade",
      "cad",
      "rendering",
      "research",
    ],
    summary:
      "RE:STAGE, a performing-arts building on Valencia Street in Los Angeles (black-box theatre, rehearsal studio, classrooms and lecture hall, café and fabrication shop), taken through design development as an integrated set: structure, envelope, materials, MEP, life safety, accessibility, cost and carbon, documented in 66 sheets and two construction animations.",
    details:
      "Each team in the course develops a design from the previous semester’s studio, and the project chosen for ours was RE:STAGE, the partner project my teammate and I had designed the semester before. Working as a team of nine, we developed it into an integrated building: structural, material and cladding systems chosen through documented comparisons of cost, weight and performance; three façade chunks resolved in wall sections and details; egress, fire separation and ADA plans; solar, wind and natural-ventilation studies; energy and daylight outcomes before and after design changes; mechanical and acoustic systems; and a cost and embodied-carbon analysis with proposed reductions. Following the course’s hybrid format, the set pairs 24 × 36 sheets with animations that build the structure and assemble a façade chunk layer by layer.",
    specs: [
      [
        "Course",
        "AS3122 Design Development: Integrated Design Project, SCI-Arc",
      ],
      ["Instructor", "Herwig Baumgartner"],
      ["Consultants", "Sophie Pennetier (structure), Jamey Lyzun, Arup (MEP)"],
      ["Team", "Group of 9"],
      ["Site", "Valencia St and 12th St, Los Angeles"],
    ],
    cover: "assets/projects/p04/cover-chunk3-detail2.jpg", // A9.12 Chunk 3 Detail 2, chunk and labels only
    // Whole sheets, two per row, in set order; the two animation sheets play their videos.
    layout: "sheets",
    media: media("p04", [
      [
        "sheets/01.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · Sheet Index",
      ],
      [
        "sheets/02.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A0.0 · Site Plan",
      ],
      [
        "sheets/03.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · S1.0 · Structural Selection",
      ],
      [
        "sheets/04.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · S1.1 · Structural Selection",
      ],
      [
        "sheets/05.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · S1.2 · Structural Selection",
      ],
      [
        "sheets/06.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · S2.0 · Structural Axonometric",
      ],
      [
        "sheets/07.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · S2.1 · Measurable Outcome – Structure",
      ],
      [
        "sheets/08.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · S2.2 · Measurable Outcome – Structure",
      ],
      [
        "animation-structure.mp4",
        "video",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · S3.0 · Structural Animation",
      ],
      [
        "sheets/10.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A1.0 · Ground Floor Plan",
      ],
      [
        "sheets/11.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A1.1 · Second Floor Plan",
      ],
      [
        "sheets/12.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A1.2 · Third Floor Plan",
      ],
      [
        "sheets/13.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A1.3 · Fourth Floor Plan",
      ],
      [
        "sheets/14.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A2.0 · Sections",
      ],
      [
        "sheets/15.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A3.0 · Elevations",
      ],
      [
        "sheets/16.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A4.0 · Material Selection",
      ],
      [
        "sheets/17.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A4.1 · Material Selection",
      ],
      [
        "sheets/18.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A4.2 · Material Selection",
      ],
      [
        "sheets/19.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A5.0 · System Selection",
      ],
      [
        "sheets/20.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A5.1 · System Selection",
      ],
      [
        "sheets/21.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A5.2 · System Selection",
      ],
      [
        "animation-chunk.mp4",
        "video",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A6.0 · Animation, Chunk 1",
      ],
      [
        "sheets/23.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A7.0 · Chunk Selection",
      ],
      [
        "sheets/24.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A7.1 · Chunk 1 Wall Section 1",
      ],
      [
        "sheets/25.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A7.11 · Chunk 1 Detail 1",
      ],
      [
        "sheets/26.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A7.12 · Chunk 1 Detail 2",
      ],
      [
        "sheets/27.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A7.13 · Chunk 1 Detail 3",
      ],
      [
        "sheets/28.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A7.14 · Chunk 1 Detail 4",
      ],
      [
        "sheets/29.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A7.2 · Chunk 1 Wall Section 2",
      ],
      [
        "sheets/30.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A7.21 · Chunk 1 Detail 5",
      ],
      [
        "sheets/31.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A7.22 · Chunk 1 Detail 6",
      ],
      [
        "sheets/32.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A7.23 · Chunk 1 Detail 7",
      ],
      [
        "sheets/33.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A7.24 · Chunk 1 Detail 8",
      ],
      [
        "sheets/34.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A7.3 · Measurable Outcome – R-Value",
      ],
      [
        "sheets/35.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A8.1 · Chunk 2 Wall Section",
      ],
      [
        "sheets/36.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A8.11 · Chunk 2 Detail 1",
      ],
      [
        "sheets/37.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A8.12 · Chunk 2 Detail 2",
      ],
      [
        "sheets/38.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A8.13 · Chunk 2 Detail 3",
      ],
      [
        "sheets/39.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A8.14 · Chunk 2 Detail 4",
      ],
      [
        "sheets/40.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A9.1 · Chunk 3 Wall Section",
      ],
      [
        "sheets/41.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A9.11 · Chunk 3 Detail 1",
      ],
      [
        "sheets/42.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A9.12 · Chunk 3 Detail 2",
      ],
      [
        "sheets/43.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A9.13 · Chunk 3 Detail 3",
      ],
      [
        "sheets/44.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A10.0 · Egress and Occupancy Load",
      ],
      [
        "sheets/45.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A10.1 · Egress and Occupancy Load",
      ],
      [
        "sheets/47.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A11.0 · Reflected Ceiling Plan",
      ],
      [
        "sheets/48.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A12.0 · Fire Separation Analysis",
      ],
      [
        "sheets/49.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A13.0 · ADA Floor Plans & Details",
      ],
      [
        "sheets/50.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A13.1 · ADA Floor Plans & Details",
      ],
      [
        "sheets/51.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A13.2 · ADA Floor Plans & Details",
      ],
      [
        "sheets/52.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · A13.3 · ADA Floor Plans & Details",
      ],
      [
        "sheets/53.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · M1.0 · Solar and Wind Study",
      ],
      [
        "sheets/54.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · M2.0 · Measurable Outcome – MEP",
      ],
      [
        "sheets/55.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · M2.1 · Measurable Outcome – MEP",
      ],
      [
        "sheets/56.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · M2.2 · Measurable Outcome – MEP",
      ],
      [
        "sheets/57.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · M2.3 · Measurable Outcome – MEP",
      ],
      [
        "sheets/58.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · M2.4 · Measurable Outcome – MEP",
      ],
      [
        "sheets/59.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · M3.0 · Natural Ventilation",
      ],
      [
        "sheets/60.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · M3.1 · Natural Ventilation",
      ],
      [
        "sheets/61.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · M4.0 · Mechanical System",
      ],
      [
        "sheets/62.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · M5.0 · Mechanical Diagram Axon",
      ],
      [
        "sheets/63.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · M6.0 · Acoustic Diagram Axon",
      ],
      [
        "sheets/64.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · DD1.0 · Costs Analysis",
      ],
      [
        "sheets/65.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · DD2.0 · Embodied Carbon Improvements",
      ],
      [
        "sheets/66.jpg",
        "image",
        "3 / 2",
        "Drawing set",
        "RE:STAGE · DD2.1 · Carbon Analysis",
      ],
    ]),
  },
  {
    id: "p05",
    title: "Robotics + Biopolymer Composites",
    year: "2026",
    discipline: "Robotic fabrication · Biocomposites",
    topics: ["robotic-fab", "toolpaths", "material", "research", "facade"],
    cover: "assets/projects/p05/robot-green-panel.jpg", // hover image in the project list
    summary:
      "An applied-studies workshop on blue biocomposites: building materials made from the side streams of California mariculture, such as mussel and oyster shells, tested through robotic 3D printing.",
    details:
      "We developed our own biopolymer composite recipes from crushed, milled and graded shell, then printed them on an ABB arm with a paste extruder. The work moved from sourcing and processing the shell, through recipe and extrusion tests, to ribbed and lattice panels for façades, looking at how texture, surfacing and material variation affect both how a panel performs and how it reads.",
    specs: [
      [
        "Course",
        "Territorial Materials: Creating Blue Biocomposites in the Local Californian Ecology",
      ],
      [
        "Instructors",
        "Mette Ramsgaard Thomsen (Royal Danish Academy), Kai Johnson",
      ],
      ["Tools", "ABB robot, paste extruder, teach pendant, mill and sieves"],
      ["Team", "Workshop of 22 participants"],
    ],
    media: media("p05", [
      [
        "extruder-green-wide.jpg",
        "image",
        "4 / 3",
        "Overview",
        "The ABB arm printing a biocomposite panel: a paste extruder lays down a branching, ribbed lattice in a green shell-aggregate mix.",
        { full: true },
      ],
      [
        "crushing-shells.mp4",
        "video",
        "16 / 9",
        "Material",
        "Processing a side stream: discarded bivalve shells crushed by hand before milling.",
        { wide: true },
      ],
      [
        "mussel-shells.jpg",
        "image",
        "3 / 4",
        "Material",
        "Feedstock: mussel shells, a by-product of mussels farmed along the California coast, collected for aggregate.",
      ],
      [
        "shell-grinder.jpg",
        "image",
        "3 / 4",
        "Material",
        "Shell milled to powder. Particle size governs how the paste extrudes and how the surface finishes.",
      ],
      [
        "sieving.jpg",
        "image",
        "3 / 4",
        "Material",
        "Sieving the milled shell to a consistent grading before mixing.",
      ],
      [
        "recipe-aggregates.jpg",
        "image",
        "3 / 4",
        "Material",
        "Recipe development: graded shell aggregates and binders measured out for test batches.",
      ],
      [
        "toolpath-elevation.jpg",
        "image",
        "600 / 321",
        "Toolpath",
        "Panel toolpath (red) beside the printed-bead mesh it produces, in elevation: horizontal bands and vertical ribs interlock into one printable lattice.",
        { full: true },
      ],
      [
        "toolpath-axon.jpg",
        "image",
        "600 / 386",
        "Toolpath",
        "The same panel in axonometric: toolpath and resulting bead geometry side by side.",
        { full: true },
      ],
      [
        "robot-track.jpg",
        "image",
        "4 / 3",
        "Robotic printing",
        "The ABB industrial arm on its linear track: the rail extends the reach so long panels print in one setup.",
        { full: true },
      ],
      [
        "extrusion.mp4",
        "video",
        "9 / 16",
        "Robotic printing",
        "Paste extruding from the robot-mounted nozzle.",
      ],
      [
        "robot-green-panel.jpg",
        "image",
        "3 / 4",
        "Robotic printing",
        "The end-effector, a cartridge paste extruder, over a finished green panel.",
      ],
      [
        "extruder-ribbed.jpg",
        "image",
        "27 / 40",
        "Robotic printing",
        "Printing the grey ribbed panel: the nozzle traces each fin contour layer by layer.",
      ],
      [
        "nozzle-lattice.jpg",
        "image",
        "3 / 4",
        "Robotic printing",
        "The extruder laying down a lattice layer. Bead width and overlap set the panel’s openness.",
      ],
      [
        "robot-wrist.jpg",
        "image",
        "3 / 4",
        "Robotic printing",
        "The robot wrist and tool flange, with the extruder’s air and signal lines routed along the arm.",
      ],
      [
        "printing-panel.jpg",
        "image",
        "3 / 4",
        "Robotic printing",
        "A ribbed panel mid-print, layers stacking along the curved fins.",
      ],
      [
        "printing-ribs.jpg",
        "image",
        "4 / 3",
        "Robotic printing",
        "Printing a ribbed panel: fins built up layer by layer from a single base contour.",
        { full: true },
      ],
      [
        "green-panel.jpg",
        "image",
        "4 / 3",
        "Results",
        "The finished green panel: a ribbed, branching lattice on a printed base frame.",
        { full: true },
      ],
      [
        "green-detail.jpg",
        "image",
        "3 / 4",
        "Results",
        "Detail of the cured green mix. The shell aggregate stays visible in every bead.",
      ],
      [
        "rib-detail.jpg",
        "image",
        "3 / 4",
        "Results",
        "Layer lines and fin geometry after curing.",
      ],
      [
        "measured-panel.jpg",
        "image",
        "9 / 16",
        "Results",
        "Measuring a finished lattice panel against its toolpath dimensions.",
      ],
      [
        "material-swatches.jpg",
        "image",
        "9 / 16",
        "Results",
        "Test swatches: one relief printed in three mixes to compare colour, texture and finish.",
      ],
      [
        "panel-display.jpg",
        "image",
        "3 / 4",
        "Results",
        "Finished panels in raking light: at façade scale the relief reads as texture.",
      ],
      [
        "tile-shadow.jpg",
        "image",
        "3 / 4",
        "Results",
        "A single tile in direct sun, shading itself with its own relief.",
      ],
    ]),
  },
  {
    id: "p06",
    title: "Earth as Object",
    year: "2026",
    discipline: "3D scanning · 3D modeling · Formwork fabrication",
    topics: ["material", "research", "cad", "dfm"],
    summary:
      "A hybrid object of rammed earth and found rock, designed and built by a team of four in the seminar Earth as Object: Rammed Earth, Rocks and the Geology of Time.",
    details:
      "The seminar treated geology as a design project: framing, encasing and juxtaposing irregular found rock with constructed form. We surveyed rocks from every side, designed the object and its formwork digitally, then built an MDF mold, rammed earth into it in compacted lifts around steel reinforcement, and struck the formwork to reveal the strata. Working from drawing to model to full-scale casting tested how a raw, imprecise material translates into a precise digital workflow of fabrication, forming and assembly.",
    specs: [
      [
        "Course",
        "Earth as Object: Rammed Earth, Rocks & the Geology of Time, SCI-Arc applied studies seminar",
      ],
      ["Instructor", "Marcelo Spina, with Sanghyun Suh"],
      [
        "Tools",
        "3D scanning, Rhino 3D modeling, MDF formwork, rammed earth, steel reinforcement",
      ],
      ["Team", "Group of 4"],
    ],
    cover: "assets/projects/p06/cover-object-front.jpg", // 4:3, whole model in frame
    media: media("p06", [
      [
        "object-front-wide.jpg",
        "image",
        "1086 / 960",
        "Overview",
        "The finished object: rammed-earth slabs leaning into one another around found rock.",
        { full: true },
      ],
      [
        "drawing-exploded.jpg",
        "image",
        "2600 / 1423",
        "Drawings",
        "Exploded axonometrics of the components and how they stack and lean together.",
        { full: true },
      ],
      [
        "drawing-view-a.jpg",
        "image",
        "3 / 4",
        "Drawings",
        "Line drawing: the rock nested in the angle between the slabs.",
      ],
      [
        "drawing-view-b.jpg",
        "image",
        "3 / 4",
        "Drawings",
        "Top view: the layered slab edges and the rock between them.",
      ],
      [
        "drawing-view-c.jpg",
        "image",
        "3 / 4",
        "Drawings",
        "Line drawing from a third angle, showing the base and leaning planes.",
      ],
      [
        "model-scanned-rocks.jpg",
        "image",
        "1319 / 674",
        "Design",
        "3D model: the layered slabs with the found rocks placed in as 3D-scanned meshes.",
        { full: true },
      ],
      [
        "pigment-layers.jpg",
        "image",
        "2600 / 1452",
        "Design",
        "Layering recipe for each slab: pigment mix per lift (5% and 15% pigment, with 5% or 10% black) and each layer’s volume in cubic inches.",
        { full: true },
      ],
      [
        "formwork-model.jpg",
        "image",
        "3 / 2",
        "Design",
        "Digital formwork model: each mold part colour-coded for cutting and assembly.",
        { wide: true },
      ],
      [
        "rock-survey.jpg",
        "image",
        "3 / 4",
        "Design",
        "Rock survey: found rocks recorded from the top, bottom and each elevation, compared at scale.",
      ],
      [
        "formwork-build.jpg",
        "image",
        "4 / 3",
        "Fabrication",
        "Cutting and screwing together the MDF formwork.",
        { wide: true },
      ],
      [
        "formwork-upright.jpg",
        "image",
        "3 / 4",
        "Fabrication",
        "An angled mold assembled on the bench, ready to be filled.",
      ],
      [
        "formwork-bench.jpg",
        "image",
        "3 / 4",
        "Fabrication",
        "The mold from another side, showing its tilted walls.",
      ],
      [
        "ramming.mp4",
        "video",
        "9 / 10",
        "Fabrication",
        "Ramming earth into the formwork in compacted lifts around steel reinforcement.",
      ],
      [
        "object-detail.jpg",
        "image",
        "3 / 4",
        "Fabrication",
        "The struck surface: compaction layers read as artificial strata.",
      ],
      [
        "object-gallery.jpg",
        "image",
        "3 / 2",
        "Results",
        "On the floor, showing the slabs’ layered strata and the found rock between them.",
        { wide: true },
      ],
      [
        "object-side.jpg",
        "image",
        "3 / 4",
        "Results",
        "Side view, with the slabs leaning against one another.",
      ],
      [
        "exhibition.jpg",
        "image",
        "4 / 3",
        "Results",
        "On show in the end-of-term exhibition.",
        { full: true },
      ],
    ]),
  },
];
// Order of the project list (and its numbering on the matrix).
export const PROJECTS = ['p01', 'p04', 'p02', 'p03', 'p05', 'p06'].map(id => ALL_PROJECTS.find(p => p.id === id));

// Levels: 1 introduced · 2 proficient · 3 expert. Drawn from the resume; adjust as you see fit.
// Research entries: same fields as a project (id 'r01', 'r02'…). Shown under Projects + Research → Research.
export const RESEARCH = [
  {
    "id": "r01",
    "kind": "paper",
    "title": "Material Memory: Designing Through Deformation",
    "year": "2026",
    "discipline": "Thesis preparation",
    "topics": [
      "research",
      "cybernetics",
      "material",
      "isf",
      "robotic-fab",
      "structure"
    ],
    "specs": [
      [
        "Format",
        "Self-guided research"
      ],
      [
        "Term",
        "Fall 2026"
      ],
      [
        "Stage",
        "Thesis pre-research"
      ]
    ],
    "course": "Self-guided pre-thesis research: how material behavior under seismic forces and vibration can inform the design and robotic fabrication of architecture, through literature, computational studies and formed sheet-material panels.",
    "tags": [
      "Seismic behavior",
      "Material memory",
      "Incremental sheet forming",
      "Robotic fabrication",
      "Markov chains",
      "Springback"
    ],
    "summaryLabel": "Description",
    "summary": "A self-guided thesis proposal that turns research on deformation, hysteresis and mechanical memory into a family of robotically formed sheet-material panels, measured against their intended geometry and assembled into an architectural fragment, with a Markov-chain model of how materials move between states under load.",
    "sections": [
      [
        "Abstract",
        [
          "This project investigates how research into seismic forces, vibration, and material deformation informs architectural design and robotic fabrication. The thesis studies how loading history affects material behavior and translates selected findings into the geometry, connections, and assembly of fabricated components.",
          "The project combines a review of engineering research and architectural precedents, focused computational studies, and the robotic fabrication of a family of sheet-material panels. The project will document changes in geometry during fabrication, including the relationship between intended and achieved form. The computational study will examine Markov chains as a framework for representing material-state transitions and exploring predictions under defined loading assumptions.",
          "The physical outcome will be an architectural fragment assembled from the fabricated panels, supported by a documented material and fabrication library. The thesis establishes a research-led design process connecting knowledge of seismic behavior with material transformation, robotic production, and architectural expression."
        ]
      ],
      [
        "Research scope",
        [
          "The central question is: How can knowledge of material behavior under seismic forces and vibration inform the design and robotic fabrication of architecture? Research will focus on deformation, hysteresis, buckling, and the influence of geometry and connections on response to loading. Structural dynamics literature will establish the seismic context, while mechanical-memory research will support the investigation of history-dependent behavior (Chopra; Paulsen and Keim; Shohat et al.).",
          "Published findings and precedents will guide a limited set of panel studies using one selected sheet material and two or three geometric variations. Each study will identify the behavior it draws from the literature, the resulting design decision, and its architectural consequences. The research will examine how folds, curvature, joints, and openings influence the proposed assembly and its spatial expression (Menges)."
        ]
      ],
      [
        "Fabrication component",
        [
          "Robotic forming will translate the design studies into physical panels. Camera-based measurement or accessible scanning will compare intended geometry with the fabricated result and document springback and retained deformation. These observations will guide adjustments to a subsequent toolpath or panel design, drawing on measurement-informed approaches to incremental sheet forming (Fischer et al.).",
          "The fabrication work will culminate in a small wall, screen, or shell fragment that demonstrates panel geometry, connections, and assembly. Its form will be developed through the research and the capabilities of available fabrication equipment. The prototype will assess fabrication feasibility and architectural expression; its seismic behavior will remain a research-informed proposition requiring future engineering validation."
        ]
      ],
      [
        "Computational study",
        [
          "Markov chains will be investigated through a small computational model of transitions between defined material conditions, using published data where suitable or explicitly stated simulation assumptions (Norris). Relevant history variables will be included in the state description to examine whether a Markov approximation is appropriate. This study will explore prediction conceptually and support understanding of material behavior."
        ]
      ],
      [
        "Project summary",
        [
          "Research seismic and vibration-related material behavior, translate selected findings into panel geometries, robotically fabricate and document them, and assemble an architectural fragment. The final work will bring together a concise research argument, computational studies, a material-specimen library, and a built demonstration of how research informs fabrication and architectural design."
        ]
      ],
      [
        "Sources and references",
        [
          "Chopra, Anil K. Dynamics of Structures: Theory and Applications to Earthquake Engineering. 5th ed. in SI units, Pearson, 2020.",
          "Fischer, Joseph D., et al. “Iterative Learning Control of Single Point Incremental Sheet Forming Process Using Digital Image Correlation.” Procedia Manufacturing, vol. 34, 2019, pp. 940–49. https://doi.org/10.1016/j.promfg.2019.06.108.",
          "Menges, Achim. “Material Computation: Higher Integration in Morphogenetic Design.” Architectural Design, vol. 82, no. 2, 2012, pp. 14–21. https://doi.org/10.1002/ad.1374.",
          "Norris, J. R. Markov Chains. Cambridge University Press, 1997. https://doi.org/10.1017/CBO9780511810633.",
          "Paulsen, Joseph D., and Nathan C. Keim. “Mechanical Memories in Solids, from Disorder to Design.” Annual Review of Condensed Matter Physics, vol. 16, 2025, pp. 61–81. https://doi.org/10.1146/annurev-conmatphys-032822-035544.",
          "Shohat, Dor, et al. “Memory from Coupled Instabilities in Unfolded Crumpled Sheets.” Proceedings of the National Academy of Sciences, vol. 119, no. 28, 2022, article e2200028119. https://doi.org/10.1073/pnas.2200028119."
        ],
        "refs"
      ]
    ],
    "pdfs": [
      [
        "Pre-thesis proposal (PDF)",
        "assets/research/material-memory-pre-thesis.pdf"
      ]
    ]
  },
  {
    "id": "r02",
    "kind": "paper",
    "title": "A History of Worldmaking",
    "year": "2026",
    "discipline": "Cybernetics + theory",
    "topics": ["research", "control", "cybernetics"],
    "specs": [
      [
        "Course",
        "HT2766 A History of Worldmaking, SCI-Arc"
      ],
      [
        "Instructor",
        "Damjan Jovanovic"
      ],
      [
        "Term",
        "Fall 2026"
      ],
      [
        "Format",
        "History + theory seminar"
      ],
      [
        "Work",
        "Two written propositions"
      ]
    ],
    "course": "A seminar on architecture’s history told through the worlds it has imagined, from cosmological diagrams, perspective and the ideal city to cinema, games, simulation and AI world models: how worlds are conceived, represented, inhabited and changed.",
    "tags": [
      "Worldmaking",
      "Utopia",
      "Collective space",
      "Spatial governance",
      "Markov chains",
      "Cybernetics"
    ],
    "summaryLabel": "Summary",
    "summary": "Two propositions on how architecture makes worlds. The first argues that a world requires a coherent order people can enter, question or resist, reading shared centres, More’s Utopia and Superstudio’s Continuous Monument for the tension between collective life and control. The second proposes a city whose shared rooms are governed by their inhabitants through a revisable Markov-chain ruleset, then tests who that system leaves out.",
    "sections": [
      [
        "Conversation I — A world requires…",
        [
          "A world requires a coherent order that people can enter, question, or resist. I’m interested in how architecture makes worlds not only by organizing space, but by shaping relationships between people and a community. A city or building determines what we share, how we move, where we gather, and sometimes who gets to make decisions. These arrangements can create a sense of community, but they can also become a means of controlling it when corrupted. I think this tension is especially important when architecture attempts to imagine a better form of collective life.",
          "Eliade’s The Sacred and the Profane made me think about how a shared center gives a world meaning. For him, sacred space is distinct from ordinary, undifferentiated space because it provides orientation. I wonder whether something similar happens in communal living. A courtyard, shared kitchen, or assembly space can become a center through the routines and relationships that develop around it, as third spaces. The significance of these spaces comes not only from their design, but from what people repeatedly do together. Yet a center also produces boundaries: who belongs, who remains outside, and whose practices give the space its meaning?",
          "More’s Utopia makes this contradiction especially interesting. Its common property and coordinated daily life raise questions that are also central to socialist thought: what should belong to everyone, and how should people organize life together? The idea of collective ownership suggests that architecture could support a society less divided by private interests. Yet Utopia’s apparent equality depends on strict routines and regulated movement; sharing resources does not automatically mean sharing power. A world designed for the collective can still leave little room for individual difference, especially if the collective order is decided in advance. However, this may be rather an issue of representation.",
          "Furthermore, Goodman helped understand worlds as constructed through systems of relations rather than as neutral containers. Superstudio’s Continuous Monument turns this problem into an architectural image; its repeated grid stretches across different landscapes as though one order could organize everything. That continuity might suggest a world without divisions, but it also threatens to erase the identities of the places and communities it covers. It makes me question whether imposing the same system everywhere can really produce a shared world, or whether collective life depends on differences that a universal design cannot anticipate.",
          "This brings me to the problem of the opening proposition. If a society prevents people from resisting its rules, does it stop being a world? Even an oppressive, corrupt order creates a reality that people must navigate. Maybe resistance is not a condition for a world to exist, but a measure of whether its inhabitants can participate in changing its rules. Architecture makes a world by establishing shared spaces, orientations, and relationships of collectivity. What matters politically is whether the people who live within that order can also impact and shape it."
        ],
        "part"
      ],
      [
        "Conversation II — What if…",
        [
          "What if the right to determine how a city’s shared spaces are organized belonged to its inhabitants rather than its property owners?"
        ],
        "part"
      ],
      [
        "1. A place you know",
        [
          "An apartment building in a contemporary city. Its spatial organization is inseparable from its political organization: ownership determines who can enter, occupy, and alter space.",
          "What counts: property and its exchange value. What orients: the distinction between private and communal space, and the authority of the owner. What disappears: the everyday relationships and knowledge of inhabitants that cannot be registered through property ownership."
        ]
      ],
      [
        "2. Change one condition",
        [
          "Transfer the authority to determine the use of shared space from property ownership to inhabitation. Buildings are held in neighborhood trusts, while personal rooms and privacy remain protected.",
          "Collective ownership becomes collective authorship. In my concept matrix, center connects to sacred space, orientation, and colonialism. Rather than giving each neighborhood a permanent center, collective activities can produce temporary centers: a kitchen, workshop, or courtyard becomes significant through use. Architecture develops through adaptable partitions and shared infrastructure.",
          "Ana, 34, is a night-shift nurse living in one of these buildings. Her everyday world is organized around a different sequence of activities from that of most neighbors."
        ]
      ],
      [
        "3. Make it operate",
        [
          "Rule: each shared room has several possible states: kitchen, workshop, quiet room, or assembly space. Residents collectively define the probabilities of transitioning between them. A Markov chain algorithm proposes the next state based on the current state and these probabilities. Changes require approval and must respect accessibility, privacy, and ecological limits.",
          "Loop: current state → probabilistic proposal → approved trial → inhabitation → feedback → revision. Residents periodically adjust the transition probabilities in response to experience, while maintenance crews assess resources and a common budget compensates labor. Different spatial sequences emerge from a shared ruleset rather than a predetermined architectural form.",
          "Authority: the neighborhood sets local goals, while the federation handles conflicts across boundaries. Following Gordon Pask’s architectural mutualism, inhabitants and environment transform each other. The political question is whether inhabitants can change the rules of adaptation, not merely respond to them."
        ]
      ],
      [
        "4. Give it three layers",
        [
          "World model: a non-arboreal network of neighborhood assemblies connected through shared infrastructure. Each neighborhood has a revisable transition matrix. The city develops through multiple possible spatial trajectories rather than a single master plan.",
          "World image: a city of differentiated communal spaces, represented through local maps that show current uses, trial periods, resource flows, and unresolved disputes. Following Cosgrove, no single viewpoint can adequately represent the whole. Inhabitant’s model: Ana assumes equal voting rights mean equal influence. Returning from work, she discovers that her communal quiet room has become a workshop. Frequent daytime activity had influenced the transition probabilities, while her need for rest was underrepresented. She can request a review, but her capacity to participate is unequal."
        ]
      ],
      [
        "5. Test the remainder",
        [
          "Who pays? Children, newcomers, people with little free time, and nonhuman inhabitants cannot necessarily express their needs through assemblies. The system risks making visible participation the measure of belonging.",
          "What resists? During a prolonged heat wave, a neighborhood reserves its cooled rooms for residents while outsiders need shelter. Its autonomy contradicts the larger city's commitment to collective welfare. The boundaries that enable local self-governance also enable exclusion.",
          "What must change? Local control cannot be absolute. Emergency access and basic rights must override probabilistic proposals. A simple Markov chain also cannot account for histories beyond its current state unless relevant information is incorporated into that state. Asynchronous participation and independent appeals become necessary, introducing another potentially contested authority."
        ]
      ],
      [
        "Connection to Conversation I",
        [
          "Thomas More’s Utopia and Superstudio’s Continuous Monument led me to question whether equality requires a universal order. My matrix connects politics, control, regulation, equality, grids, and standardization to worldbuilding. This proposition replaces a universal spatial form with a common, revisable political framework.",
          "I now understand a world less as a finished composition and more as a system of relations that produces consequences beyond its author’s intentions. Resistance is not a condition for a world to exist; it reveals where its rules fail to register something. Collective authorship requires the material conditions to participate, not simply the formal right to do so."
        ]
      ],
      [
        "The concept matrix",
        [
          "The matrix I drew connects center, perspective, myth, world, and worldbuilding through political and spatial concepts. For this proposition, the relevant reading path runs through center and orientation, politics and control, autonomy and boundaries, rulesets and non-arboreal structures, and worldbuilding through social order and standardization. The network itself suggests that a world can emerge through interdependent relations rather than a single hierarchy. The proposal tests this idea through collective spatial governance and the conflicts that arise between local autonomy and shared obligations. The conceptual matrix suggests possible relationships; a Markov transition matrix formalizes probabilities between spatial states. They are distinct, but both shift attention from a fixed whole toward relationships and possible transformations."
        ]
      ],
      [
        "Sources and references",
        [
          "Mircea Eliade, The Sacred and the Profane: The Nature of Religion (1959), Chapter I.",
          "Nelson Goodman, Ways of Worldmaking (1978), Chapter 1, “Words, Works, Worlds.”",
          "Thomas More, Utopia (1516), Book II.",
          "Superstudio, The Continuous Monument (1969–1971).",
          "Gordon Pask, “The Architectural Relevance of Cybernetics” (1969), pp. 494–496.",
          "Denis Cosgrove, Apollo’s Eye (2001), Chapter 9, pp. 235–267."
        ],
        "refs"
      ]
    ],
    "figures": [
      { "type": "image", "src": "assets/research/worldmaking-utopia-woodcut.jpg", "aspect": "1051 / 1473", "group": "Conversation I", "caption": "The island of Utopia, woodcut from the 1516 edition of Thomas More’s Utopia. Bibliothèque nationale de France." },
      { "type": "image", "src": "assets/research/worldmaking-concept-matrix.jpg", "aspect": "1377 / 1063", "group": "Conversation II", "caption": "Semester concept matrix: original handwritten map developed throughout the semester." }
    ],
    "pdfs": [
      [
        "Conversation I (PDF)",
        "assets/research/worldmaking-conversation-1.pdf"
      ],
      [
        "Conversation II (PDF)",
        "assets/research/worldmaking-conversation-2.pdf"
      ]
    ]
  },
  {
    "id": "r03",
    "abstract": "This paper reads the Westin Bonaventure in Los Angeles as a historicized mask: a building that neither imitates the city nor shuts it out, but reorganizes urban conditions such as density, movement, visibility and encounter into an enclosed interior. Three operations are traced. Through construction, the central concrete core and exposed circulation bring to the surface what Giedion described as the hidden, decisive layer of modern building, yet stage it as spectacle rather than transparency. Through spatial organization, oppositions of mass and glass, void and path, visibility and restriction make the interior legible in Barthes’s semiotic terms, as a city that is read as much as occupied. Through continuity, the building gathers specialized parts into one fragmented, disorienting whole that anticipates Koolhaas’s Junkspace. The paper argues that the Bonaventure marks a shift in which architecture no longer responds to the city but produces it, replacing direct urban experience with a controlled interior representation, and reveals both the power and the cost of that substitution.",
    "wide": true,
    "kind": "paper",
    "title": "The Historicized Mask",
    "year": "2026",
    "discipline": "History + theory",
    "topics": ["research", "structure", "building-systems", "facade"],
    "specs": [
      [
        "Course",
        "HT2121 Architecture Urbanism III, SCI-Arc"
      ],
      [
        "Instructor",
        "Erik Ghenoiu"
      ],
      [
        "Teaching fellow",
        "Basheer Hejal"
      ],
      [
        "Term",
        "Spring 2026"
      ],
      [
        "Work",
        "Research paper"
      ]
    ],
    "course": "A survey of 20th- and 21st-century architecture and urbanism: major movements and works read through their cultural, political and technological contexts, with fieldwork on a building and close reading of a critical author.",
    "tags": [
      "Westin Bonaventure",
      "Late modernism",
      "Urban interior",
      "Semiotics",
      "Junkspace",
      "Circulation"
    ],
    "summaryLabel": "Summary",
    "summary": "John Portman’s Westin Bonaventure in Los Angeles read as a historicized mask: a building that does not shut the city out but rebuilds it inside, turning exposed circulation, a central concrete core and reflective surfaces into a controlled, legible interior city. The argument draws on Giedion (construction), Barthes (urban semiotics) and Koolhaas (Junkspace).",
    "sections": [
      [
        "Paper",
        [
          "The most immediate condition within the Westin Bonaventure is that movement is not hidden. Circulation is exposed, layered, and constantly visible within a large interior void. Ramps, bridges, and balconies do not disappear into corridors but instead structure the experience of the space itself. The building does not guide movement quietly; it stages it. This staging makes circulation more than a practical device. Movement becomes part of the architecture’s visible content, something both performed and watched. The user is not simply passing through space but entering into a field of layered relationships, where paths and viewpoints become part of a larger spatial composition. In this way, circulation is not secondary to the Bonaventure’s identity. It is one of the primary means through which the building produces meaning.",
          "This paper argues that the Bonaventure operates as a historicized mask, in which the city is not directly experienced but reorganized and reproduced as an interior condition. Through construction, spatial organization, and surface, the building filters and replaces the external urban environment with a controlled, legible system.",
          "The idea of the mask here is not just decorative. It does not refer to a thin facade placed over reality, but to a spatial operation that both conceals and reconstructs. The Bonaventure does not simply separate the user from the surrounding city. It takes urban conditions such as density, movement, visibility, and social encounter and reformulates them within an enclosed architectural environment. The city is therefore not absent, but an interiorized image of itself.",
          "The Bonaventure’s spatial condition is not an isolated phenomenon. It belongs to a longer trajectory of architecture. Giedion emphasizes this continuity when he writes, “We see at the same time, indeed with greater assurance, that the architecture we now describe as ‘new’ is a legitimate part of an entire century of development.” This statement reframes modern architecture as an evolution rather than a rupture. The Bonaventure should therefore be understood as an intensification of ongoing transformations in structure and perception. It is not simply a strange late-modern object detached from architectural history. Rather, it extends a longer historical movement in which architecture increasingly abandons static monumentality in favor of new forms of construction.",
          "The transformation is also not purely technical. Giedion insists that “Construction is also not mere ratio. The attitude that drove the previous century to expand our knowledge of matter, so much that it resulted in a previously inconceivable command of it, is as much the expression of an instinctive drive as is any artistic.” Construction therefore carries intention beyond efficiency. In the Bonaventure, this is evident in the way structure organizes experience. The central concrete core does not simply support the building. It produces orientation, hierarchy, and movement. It functions as both a structural anchor and a perceptual center. Giedion’s point is especially useful here because it allows construction to be read not as background engineering, but as an active architectural force.",
          "Giedion further describes construction as operating beneath visibility: “What remains unfaded of the architecture is those rare instances when construction breaks through. Construction based entirely on provisional purposes, service, and change is the only part of building that shows an unerringly consistent development. Construction in the nineteenth century plays the role of the sub-conscious. Outwardly, construction still boasts the old pathos; underneath, concealed behind facades, the basis of our present existence is taking shape.” In the Bonaventure, this concealed condition becomes moreso exposed. Circulation is no longer a hidden infrastructure but a visible system. This passage is especially important because it describes construction as both hidden and historically decisive. The building seems to enact the very “breaking through” that Giedion identifies. What is usually buried beneath facade and ornament becomes part of the building’s visible image. Yet the Bonaventure does not simply reveal construction in a literal or transparent way. Instead, it aestheticizes that revelation, turning structural and circulatory systems into a theatrical spatial field.",
          "This exposure, however, does not create transparency in the conventional sense. Instead, it produces a more controlled environment. The building reframes perception by reorganizing urban experience - internally. The city is no longer encountered directly. It is reconstructed through structure. This is one of the Bonaventure’s central paradoxes. It appears open because movement is so visible, because levels are stacked in view, and because reflective surfaces increase the sense of exposure, yet, that visibility is entirely curated. The user sees only what the building has already framed. The apparent openness of the interior is therefore not the openness of the city and the building does not open itself to the city so much as absorb the city into its own spatial logic.",
          "If construction reorganizes perception, it also produces meaning. Barthes identifies a tension between function and meaning, arguing, “We gradually discover that there exists a kind of contradiction between signification and another order of phenomena, and that consequently signification possesses an irreducible specificity. For instance, certain urbanists, or certain of those investigators who are studying urban planning, are obliged to note that, in certain cases, there exists a conflict between the functionalism of a part of the city, let us say of a neighborhood or a district, and what I should call its semantic content (its semantic power).” In this sense, the Bonaventure’s circulation system is efficient, yet its spatial effect exceeds utility. A ramp does not simply transport a body from one point to another - it also signifies motion, public visibility, and internal dynamism. Barthes helps clarify that function never fully exhausts meaning. The Bonaventure’s spaces work, but they also communicate.",
          "The atrium does not simply connect spaces. It produces an image of the city. The layering of levels, the visibility of movement, and the use of reflective surfaces create a condition in which urban life is represented rather than directly experienced. This representation depends on compression.",
          "Barthes further explains that cities operate through structured contrasts: “From all evidence, each city possesses this kind of rhythm; Kevin Lynch has noted as much: there exists in every city, from the moment when it is truly inhabited by man, and made by him, that basic rhythm of signification which is opposition, alternation and juxtaposition of marked and nonmarked elements.” The Bonaventure reproduces this internally. Heavy concrete contrasts with reflective glass. Open void contrasts with enclosed circulation paths. Visibility contrasts with restriction. These oppositions are not accidental. They are what make the building legible as a signifying environment. One understands the space through alternation and juxtaposition rather than through singular clarity. The Bonaventure creates a rhythm of marked and unmarked elements, of emphasis and recession, that allows the interior to function like a semiotic city. It is not only occupied but read.",
          "These oppositions produce legibility. The building becomes readable as a system. However, this readability does not equate to transparency. It is mediated through signification. The user can perceive the major terms of the system, the central void, the bridges, the elevators, the concrete mass, yet still remain uncertain about precise orientation. This gap between legibility and mastery is essential.",
          "Barthes also emphasizes the role of specialized spaces, noting, “Hence we discover that, if we want to produce the semiology of the city, we must intensify, more meticulously, the signifying division. For this, I appeal to my experience as an amateur of cities. We know that, in certain cities, there exist certain spaces which present a very extended specialization of functions.” The Bonaventure intensifies this condition. Each programmatic element is clearly defined, yet all are contained within a single continuous volume. Rooms, lobbies, shops, balconies, elevators, and circulation paths are specialized, but they do not disperse across an actual city. Instead, they are concentrated into one interior totality. The building condenses specialized urban functions into a singular megastructure. Barthes’s emphasis on signifying division is useful here because the Bonaventure depends on the differentiation of parts in order to produce the impression of an internal city.",
          "All this produces a semiotic environment. The building does not reveal the city as it is. It encodes it. Urban life becomes structured as a system of signs. Its materials, paths, layers, and thresholds all direct interpretation. Reflective surfaces signify multiplicity and immateriality. Concrete suggests permanence and infrastructural force. Visible circulation signifies collective movement. The user is therefore not only moving through the Bonaventure, but also reading a constructed language of urban interiority.",
          "Koolhaas provides a framework for understanding the broader spatial condition in which the Bonaventure operates. He describes a shift from structured composition to accumulation, writing, “Each element performs its task in negotiated isolation. Whereas detailing once suggested the coming together, possibly forever, of disparate materials, it is now a transient coupling, waiting to be undone, unscrewed, a temporary embrace with a high probability of separation; no longer the orchestrated encounter of difference, but the abrupt end of a system, a stalemate.” The building is continuous but fragmented. Koolhaas’s language of “negotiated isolation” and “temporary embrace” helps explain why the Bonaventure feels both unified and discontinuous at once, paradoxically. It is less a singular composition than an accumulation of adjacent systems. The parts meet, but they do not fully synthesize. Their relation is provisional, tense, and incomplete.",
          "Koolhaas further describes Junkspace as paradoxical, capable of being “absolutely chaotic or frighteningly aseptic—like a best-seller—overdetermined and indeterminate at the same time. There is something strange about ballrooms, for instance: huge wastelands kept column-free for ultimate flexibility.” The Bonaventure produces this same duality. Its system is highly controlled, yet difficult to fully comprehend. Movement is structured, yet disorienting. The building is polished and managed, but also spatially excessive. Koolhaas’s contrast between chaos and asepsis is especially relevant because the Bonaventure similarly oscillates between spectacle and emptiness, between intense visual stimulation and somewhat blank interior expanses. This leads to a loss of spatial certainty. Koolhaas writes, “The curse of public space: latent fascism safely smothered in signage, stools, sympathy …Junkspace is postexistential; it makes you uncertain where you are, obscures where you go, undoes where you were. Who do you think you are? Who do you want to be?”. What matters in this passage is not only disorientation, but the deeper instability of subject-position that Koolhaas describes. Junkspace unsettles not just navigation, but identity and relation. In the Bonaventure, the visitor is repeatedly repositioned through escalators, reflective surfaces, interior balconies, and disconnected paths. One is made aware of oneself as an occupant of a system that is difficult to command or not abide by. Space no longer confirms a stable point of view. Instead, it absorbs the subject into a circulating interior field.",
          "Koolhaas also critiques the preservation of historical forms, describing “the maintenance of historical complexes that nobody wants but that the Zeitgeist has declared sacrosanct.” The Bonaventure does not preserve history directly. Instead, it absorbs and transforms it. The city is not maintained as an external condition. It is reconfigured within the building. This is why the concept of the historicized mask is useful. The Bonaventure does not imitate older urban forms, nor does it freeze them in place as heritage. It extracts certain urban relations and reincorporates them within a late-modern interior apparatus.",
          "The Bonaventure operates as a mask, but not as a superficial layer. It does not simply cover the city. It reorganizes it, and this distinction matters. A superficial reading of the mask would suggest only concealment or illusion. But the Bonaventure’s masking function is productive. It creates a substitute urban condition that becomes experientially real for the subject moving through it. The exterior city is screened out, but in its place arises a different kind of city, one based on circulation, reflection, interior monumentality, and managed visibility. The mask therefore does not deny reality outright. It reconstructs it in another form.",
          "Through construction, the building reframes perception. Through spatial organization, it produces meaning. Through continuity, it absorbs urban conditions into an interior system. Each of these operations reinforces the others. Construction supplies the building’s hidden and visible order. Spatial organization distributes that order into experience. Continuity then binds those differentiated experiences into a total environment.",
          "The mask therefore functions as a historical condition. It emerges from the structural transformations described by Giedion. It operates through the semiotic systems described by Barthes. It participates in the continuous spatial condition described by Koolhaas. The building is not just an engineering development, not just a semiotic environment, and not just an example of Junkspace - it is all of these at once. The concept of the historicized mask is useful precisely because it gathers these dimensions into a single interpretation.",
          "The city is not absent. It is present as representation. It is filtered through structure, encoded through spatial relationships, and contained within an interior system. The Westin Bonaventure reveals a shift in how architecture engages the city. It does not extend urban space outward but rather internalizes it. Through exposed circulation, centralized structure, and reflective surfaces, it transforms the city into a controlled interior environment.",
          "This transformation removes unpredictability. It substitutes direct experience with mediated perception. The concept of the historicized mask clarifies this condition. It shows how architecture can simultaneously conceal and reconstruct reality. That is why the building remains so compelling. It demonstrates that architecture can absorb urban life into itself and reproduce it as an interior image. In doing so, it reveals both the power and the cost of such a transformation.",
          "This suggests a broader implication: contemporary architecture does not simply respond to urban conditions - it produces them. The city becomes an architectural construct rather than an external field. The Bonaventure, therefore, stands as an early and powerful example of a larger shift, one in which the built environment increasingly simulates, organizes, and interiorizes what once belonged to the open city. In the Bonaventure, urban life is no longer encountered directly. It is staged, structured, and contained. The city persists, but only as an interior, urban system.",
          "What the building finally offers is not the city itself, but a historicized mask of the city, one that transforms public complexity into architectural order and urban reality into interior representation."
        ]
      ],
      [
        "Sources and references",
        [
          "Sigfried Giedion, Space, Time and Architecture: The Growth of a New Tradition, 5th ed. (Cambridge, MA: Harvard University Press, 1967), 86–87.",
          "Roland Barthes, “Semiology and Urbanism,” in The Semiotic Challenge, trans. Richard Howard (New York: Hill and Wang, 1988), 414–16.",
          "Rem Koolhaas, “Junkspace,” October 100 (Spring 2002): 175–190."
        ],
        "refs"
      ]
    ],
    "pdfs": [
      [
        "Download paper (PDF)",
        "assets/research/historicized-mask-bonaventure.pdf"
      ]
    ]
  }
];

export const SKILLS = [
  { group: 'CAD + computation', items: [
    ['Rhino 8 + Grasshopper', 3], ['Parametric design', 3], ['AutoCAD', 2], ['SolidWorks', 1], ['Revit', 3], ['KiCAD', 1],
    ['Python', 2], ['JavaScript', 2], ['HTML / CSS', 2], ['SQL', 1], ['AI-assisted development', 2]] },
  { group: 'Fabrication', items: [
    ['Research', 2], ['Robotic fabrication (ABB)', 2], ['Toolpath programming', 1], ['Incremental sheet forming', 2], ['Clay 3D printing', 2],
    ['FDM printing, repair + G-code', 3], ['Bambu Studio', 3], ['Laser cutting / etching', 3], ['CNC machining', 2], ['Soldering', 2], ['DFM (design for manufacturing)', 1]] },
  { group: 'Electronics + embedded', items: [
    ['Arduino / C++ firmware', 1], ['ESP32', 1], ['I²C sensors (MAX30102)', 1], ['Haptic actuation (DRV2605L)', 1],
    ['Control systems', 1], ['BLE', 1], ['SwiftUI', 1]] },
  { group: 'Structure + building systems', items: [
    ['Design development', 3], ['Architectural drafting', 3], ['Construction documentation', 3], ['Details + sections', 3],
    ['Mass timber / CLT concepts', 2], ['Framing + floor plates', 2], ['Façade panel systems', 2]] },
  { group: 'Representation', items: [
    ['Unreal Engine', 2], ['Maxon suite', 3], ['Cinema 4D', 2], ['Adobe suite', 3], ['ZBrush', 2], ['Figma', 2]] }
];
export const LEVELS = ['Introduced', 'Proficient', 'Expert'];

export const ABOUT = {
  // Text to be refined. The sidebar (education, experience, training) follows the resume.
  lead: '“Logic is the beginning…”',   // Spock, Star Trek VI
  paragraphs: [
    'I am completing a STEM-designated Master of Architecture at SCI-Arc (2027). My studio work has moved steadily toward architectural technology: CAD design, robotic fabrication, incremental metal/PLA sheet forming and clay printing of façade panels, electronic integration, and generative applications that turn spatial programs into massing and conceptual CLT structural systems, coordinating structure and space.',
    'I am also the person classmates come to when a 3D printer fails, diagnosing mechanical and electrical faults, replacing parts, rewiring and tuning G-code and print settings. As a teaching assistant I support students in AI-assisted design, ZBrush, AutoCAD, laser cutting and 3D printing.',
    'There’s always more to learn.'
  ],
  // Sidebar entries: { title, org, place, date, notes: [] }
  education: [
    { title: 'Master of Architecture I (STEM)', org: 'Southern California Institute of Architecture (SCI-Arc)', place: 'Los Angeles, CA', date: 'Aug 2027',
      notes: ['Merit Scholarship, 2024–2027', 'Jean Roth Driskel Scholarship nomination, Fall 2025'] },
    { title: 'B.A. Art and Art History, minor in Media Arts and Culture', org: 'Occidental College', place: 'Los Angeles, CA', date: 'Dec 2023',
      notes: ['STEM coursework: Calculus I and II', 'Dean’s List, senior year'] }
  ],
  experience: [
    { title: 'Teaching Assistant, Seminar', org: 'SCI-Arc', place: 'Los Angeles, CA', date: '2026', notes: [] },
    { title: 'Teaching Assistant, Making + Meaning', org: 'SCI-Arc', place: 'Los Angeles, CA', date: '2025, 2026',
      notes: ['Support students in AI-assisted design, ZBrush, AutoCAD, laser cutting and 3D printing'] },
    { title: 'Media Assistant, SCI-Arc Channel', org: 'SCI-Arc', place: 'Los Angeles, CA', date: '2025',
      notes: ['Archive and organize digital media for retrieval and reuse'] },
    { title: 'Architecture Intern, 3D Modeling + Rendering', org: 'SC Atelierul 511 SRL', place: 'Romania', date: '2024',
      notes: ['Produced architectural models and renderings to communicate design proposals'] }
  ],
  training: [
    { title: 'UI/UX Design Program', org: 'Columbia University (online)', date: 'Mar–Sep 2024', notes: ['Figma, research, front-end development'] },
    { title: 'Full-Stack Development Program', org: 'UC Berkeley (online)', date: 'May–Oct 2023', notes: ['HTML, CSS, JavaScript, SQL'] }
  ],
  // About header: two side-by-side reels that hard-cut between colour-graded stills
  // (made from the project photos into assets/about/). Frames with the same `pair` are two halves
  // of one image: when both are on screen, only the left caption shows.
  reels: [
    [
      { src: 'assets/about/l4.webp', pair: 'xray', caption: 'Architectural Technologies · see-through view of the haptic wearable in the hand' },
      { src: 'assets/about/l0.webp', pair: 'chips', caption: 'Architectural Technologies · the wearable’s boards: XIAO ESP32-C6, MAX30102 and DRV2605L', fit: 'contain' },
      { src: 'assets/about/l1.webp', caption: 'Architectural Technologies · incremental sheet forming' },
      { src: 'assets/about/l2.webp', caption: 'Robotics + Biopolymer Composites · ABB arm on its linear track' },
      { src: 'assets/about/l3.webp', caption: 'Robotics + Biopolymer Composites · printing ribs' },
      { src: 'assets/about/l5.webp', caption: 'Earth as Object · rammed earth detail' },
      { src: 'assets/about/l6.webp', caption: 'Architectural Technologies · formed aluminium panel' }
    ],
    [
      { src: 'assets/about/r6.webp', pair: 'xray', caption: 'Architectural Technologies · see-through view of the haptic wearable in the hand' },
      { src: 'assets/about/r0.webp', pair: 'chips', caption: 'Architectural Technologies · the wearable’s boards: XIAO ESP32-C6, MAX30102 and DRV2605L', fit: 'contain' },
      { src: 'assets/about/r1.webp', caption: 'Architectural Technologies · stepped ribs' },
      { src: 'assets/about/r2.webp', caption: 'Robotics + Biopolymer Composites · mussel shells' },
      { src: 'assets/about/r3.webp', caption: 'Purifying Façades x Studio RAP · print layers' },
      { src: 'assets/about/r4.webp', caption: 'Robotics + Biopolymer Composites · robot wrist' },
      { src: 'assets/about/r5.webp', caption: 'Robotics + Biopolymer Composites · nozzle on the lattice' },
    ]
  ]
};
