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

  { id: 'cad', label: 'CAD + documentation', group: 'representation' },
  { id: 'drawings', label: 'Technical drawings', group: 'representation' },
  { id: 'rendering', label: 'Real-time rendering', group: 'representation' },

  { id: 'research', label: 'Research', group: 'research' }   // tied to every project, and to no other topic
];

// Topic-to-topic links (the map's skeleton).
export const EDGES = [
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

export const PROJECTS = [
  {
    id: 'p01', title: 'Vertical Studio', year: '2026', discipline: 'Robotic fabrication · Electronics · DFM',
    topics: ['robotic-fab', 'isf', 'toolpaths', 'clt', 'framing', 'parametric', 'electronics', 'embedded', 'pcb', 'sensing', 'control', 'dfm', 'research'],
    summary: 'A two-part independent project in a studio on embedded intelligence: a wearable that answers a rising heart rate with a calming, heartbeat-like vibration, then a CLT building generated by a design app, with robotically formed aluminium façade panels.',
    details: [
      'The MS Architectural Intelligence Studio runs in two continuous halves. In the first, each student develops a wearable or portable product with embedded intelligence that addresses an issue in the contemporary city, working through the full stack from hardware to interface. In the second, the project scales up: the product’s brand becomes the client for an R&D centre and flagship store in Los Angeles, designed through a platform-based workflow and built in mass timber and reclaimed materials. The product’s commitments become the building’s brief.',
      'My first half asked how a wearable could create a sense of safety rather than only warn of danger, starting from how women experience the city at night. Drawing on traditional protective jewelry and on research into rhythmic, heartbeat-like touch as a way to regulate stress, I built a wearable that reads the pulse and, when it rises, answers with a slow vibration against the skin. The electronics go from breadboard to a KiCad carrier board around a XIAO ESP32-C6, a MAX30102 pulse sensor and DRV2605L haptic drivers, with Arduino firmware and a SwiftUI app over BLE to show live BPM and control the response. The housing is modular, 3D-printed jewelry.',
      'In the second half I wrote an app that generates the building: tilted discs cut atriums, pockets and a grand stair through CLT floor plates while rules keep every stair landing on solid floor and every door and floor area reachable. Floor plans, sections, axonometrics and line drawings are exported straight from the model. For the envelope I used robotic incremental sheet forming on an ABB arm: a single rounded tool presses clamped aluminium sheet down along a programmed toolpath, pass by pass, into ribbed, stepped and faceted façade panels.'
    ],
    specs: [['Studio', 'MS Architectural Intelligence Studio, Embodied (DS1711/DS4000), SCI-Arc'],
      ['Instructor', 'M. Casey Rehm'],
      ['Fabrication', 'ABB industrial robot, single-point incremental forming tool, aluminium sheet in a clamping frame'],
      ['Electronics', 'XIAO ESP32-C6, MAX30102 pulse sensor, DRV2605L haptic drivers, SwiftUI app over BLE'],
      ['Team', 'Independent']],
    cover: 'assets/projects/p01/cover-forming-closeup.jpg',   // close-up of the tool forming the ribs
    media: media('p01', [
      ['forming-ribs.mp4', 'video', '16 / 9', 'Overview', 'The forming tool tracing the ribbed panel, pressing the aluminium a little deeper on each pass.', { full: true }],
      ['wearable-side.jpg', 'image', '4 / 3', 'Wearable', 'The wearable prototype held in the hand: 3D-printed shell around the electronics.', { wide: true }],
      ['wearable-open.jpg', 'image', '4 / 3', 'Wearable', 'The prototype from the other side, showing the sensor, drivers and wiring.'],
      ['wiring-breadboard.jpg', 'image', '3 / 2', 'Electronics', 'The same circuit laid out on the breadboard.', { wide: true }],
      ['breadboard-held.jpg', 'image', '4 / 3', 'Electronics', 'The breadboard prototype, held in the hand.'],
      ['breadboard.jpg', 'image', '4 / 3', 'Electronics', 'The breadboard circuit: two DRV2605L haptic drivers and the MAX30102 pulse sensor wired to the ESP32-C6.', { full: true }],
      ['kicad-board.jpg', 'image', '2196 / 1394', 'Electronics', 'KiCad layout of the carrier board (USB only, fit check rev A): headers for the MAX30102 and DRV2605L either side of the ESP32-C6, with power-hold jumpers.', { full: true }],
      ['forming-test.mp4', 'video', '16 / 9', 'Robotic forming', 'An early forming test on a small sheet.', { wide: true }],
      ['robot-overview.jpg', 'image', '3 / 4', 'Robotic forming', 'The ABB arm over the clamping frame.'],
      ['panel-finished.jpg', 'image', '4 / 3', 'Results', 'A finished panel in its frame: stepped ribs and deep facets across the sheet.', { full: true }],
      ['stepped-ribs.jpg', 'image', '4 / 3', 'Results', 'Stepped ribs, each formed as a series of shallow descents.', { wide: true }],
      ['facet-detail.jpg', 'image', '3 / 4', 'Results', 'A deep facet, with the toolpath lines visible across the formed surface.'],
      ['app-interface.mp4', 'video', '1920 / 1106', 'CLT building app', 'The CLT building app: the generated building (seed 24) with its roof garden, layer toggles and live readouts.', { full: true }],
      ['app-model.mp4', 'video', '1400 / 1024', 'CLT building app', 'Orbiting the generated model: disc-shaped floor openings, stair cores, CLT floor plates and the column grid below.', { full: true }],
      ['line-01.jpg', 'image', '4 / 3', 'Line drawings', 'Axonometric line drawing: the glazed CLT building with skylights and roof garden.', { native: true }],
      ['line-02.jpg', 'image', '4 / 3', 'Line drawings', 'Long elevation: the discs and grand stair seen through the glazing, with the stair core and level datums.', { native: true }],
      ['line-03.jpg', 'image', '4 / 3', 'Line drawings', 'Short elevation, with the stair core and roof trees.', { native: true }],
      ['line-04.jpg', 'image', '4 / 3', 'Line drawings', 'The opposite long elevation.', { native: true }],
      ['line-05.jpg', 'image', '4 / 3', 'Line drawings', 'Short section: the floor plates cut by tilted discs, with the stair passing between them.', { native: true }],
      ['line-06.jpg', 'image', '4 / 3', 'Line drawings', 'Long section through the floor plates, discs and stairs, down to the basement level.', { native: true }],
      ['axon-01.jpg', 'image', '4 / 3', 'Axons + elevations', 'Wireframe axonometric of the CLT disc building: tilted discs carve atriums through the floor plates, held between the stair core and the column grid.', { full: true }],
      ['axon-02.jpg', 'image', '4 / 3', 'Axons + elevations', 'A second axonometric, from the opposite corner: the stair core and the grand stair threading through the discs.', { native: true }],
      ['elevation-long.jpg', 'image', '4 / 3', 'Axons + elevations', 'Long elevation in wireframe: discs above the ground-floor plinth, with the grand stair rising between them.', { native: true }],
      ['elevation-short.jpg', 'image', '4 / 3', 'Axons + elevations', 'Short elevation in wireframe, with level lines and the stair core.', { native: true }],
      ['floorplan-01.jpg', 'image', '4 / 3', 'Floor plan studies', 'Plan study, first floor: openings to the atriums below (A1, A2), pockets P1–P3, the grand stair rising from L1, and both core entrances.', { native: true }],
      ['floorplan-02.jpg', 'image', '4 / 3', 'Floor plan studies', 'Plan study: two four-storey atriums (A1, A2), pocket P6, and the grand stair rising to the roof.', { native: true }],
      ['floorplan-03.jpg', 'image', '4 / 3', 'Floor plan studies', 'Plan study: atriums A1 and A2 cut through the floor plate, with the grand stair to L3.', { native: true }],
      ['floorplan-04.jpg', 'image', '4 / 3', 'Floor plan studies', 'Plan study: atriums A1 and A2, pockets P4 and P5, and the grand stair to L2.', { native: true }],
      ['floorplan-05.jpg', 'image', '4 / 3', 'Floor plan studies', 'Plan study, ground floor: openings below, pockets P1–P3, the grand stair and both core entrances.', { native: true }],
      ['floorplan-06.jpg', 'image', '4 / 3', 'Floor plan studies', 'The floor plate with its column grid and core, before any openings are cut.', { native: true }]
    ])
  },
  {
    id: 'p02', title: 'Construction Documentation (CD)', year: '2026', discipline: 'Construction documents · BIM',
    topics: ['drawings', 'cad', 'structure', 'building-systems', 'facade', 'framing', 'clt', 'research'],
    summary: 'Palmetto, a mixed-use market and workplace on an urban lot in Los Angeles, taken from design to a coordinated construction-document set in Revit: a 41-sheet package covering code, life safety, accessibility, building systems and envelope detailing.',
    details: 'Working as a four-person team, we built a single BIM model and documented a Type II-A building of 46,601 sq ft over four storeys and a basement, mixing market, office and residential (B, M, R-2) occupancies. The set runs from zoning and floor-area calculations, life-safety and accessibility diagrams to plans, reflected ceiling plans, elevations, building and wall sections, a ventilated FRP rainscreen system, exterior details, enlarged egress-stair and accessible-bathroom drawings, schedules, and a whole-building carbon and energy analysis.',
    specs: [['Course', 'AS3140 Advanced Project Delivery, SCI-Arc'],
      ['Instructors', 'Kerenza Harris, Pavel Getov, Joe D’Oria'],
      ['Tools', 'Revit 2026, Rhino, Revit energy and carbon analysis'],
      ['Team', 'Group of 4'],
      ['Building', 'Type II-A · 4 storeys + basement · 46,601 sq ft · 52 ft']],
    cover: 'assets/projects/p02/cover-long-section.jpg',   // A-4.1 Longitudinal Building Section, drawing only
    // Whole sheets, two per row, in set order (layout: 'sheets').
    layout: 'sheets',
    media: media('p02', [
      ['sheets/01.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · G-0.0 · Cover Sheet'],
      ['sheets/02.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · G-0.1 · Renderings'],
      ['sheets/03.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · G-1.0 · Drawing Index, Project Information, Location Plan'],
      ['sheets/04.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · G-2.0 · General Notes'],
      ['sheets/05.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · G-3.0 · Abbreviations, Symbols, Notes'],
      ['sheets/06.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · G-4.1 · Accessibility Diagrams'],
      ['sheets/07.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · G-4.2 · Accessibility Diagrams'],
      ['sheets/08.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · G-4.3 · Accessibility Diagrams'],
      ['sheets/09.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · G-4.4 · Accessibility Diagrams'],
      ['sheets/10.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · G-4.5 · Accessibility Diagrams'],
      ['sheets/11.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · G-4.6 · Accessibility Diagrams'],
      ['sheets/12.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · LS.102 · Life Safety Diagram, Second Floor Plan'],
      ['sheets/13.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · A.0.0 · Energy Model Analysis (Title 24)'],
      ['sheets/14.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · A-0.1 · Wall Types'],
      ['sheets/15.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · A-0.5 · Site Plan'],
      ['sheets/16.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · A-1.0 · Parking Floor Plan'],
      ['sheets/17.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · A-1.1 · First Floor Plan'],
      ['sheets/18.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · A-1.2 · Second Floor Plan'],
      ['sheets/19.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · A-1.3 · Third Floor Plan'],
      ['sheets/20.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · A-1.4 · Fourth Floor Plan'],
      ['sheets/21.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · A-1.5 · Roof Plan'],
      ['sheets/22.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · A-2.1 · Reflected Ceiling Plan, First Floor'],
      ['sheets/23.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · A-2.2 · Reflected Ceiling Plan, Second Floor'],
      ['sheets/24.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · A-2.3 · Reflected Ceiling Plan, Third Floor'],
      ['sheets/25.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · A-2.4 · Reflected Ceiling Plan, Fourth Floor'],
      ['sheets/26.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · A-3.1 · South Building Elevation'],
      ['sheets/27.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · A-3.2 · North Building Elevation'],
      ['sheets/28.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · A-3.3 · East Building Elevation'],
      ['sheets/29.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · A-3.4 · West Building Elevation'],
      ['sheets/30.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · A-4.1 · Longitudinal Building Section'],
      ['sheets/31.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · A-4.2 · Cross Building Section'],
      ['sheets/32.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · A-4.3 · Cross Building Section 2'],
      ['sheets/33.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · A-4.5 · Wall Sections'],
      ['sheets/34.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · A-4.6 · Wall Sections'],
      ['sheets/35.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · A-5.1 · Façade System'],
      ['sheets/36.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · A-6.0 · Schedules'],
      ['sheets/37.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · A-6.1 · Exterior Details'],
      ['sheets/38.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · A-6.2 · Exterior Details'],
      ['sheets/39.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · A-6.3 · Exterior Details'],
      ['sheets/40.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · A-7.1 · Enlarged Exit Stair'],
      ['sheets/41.jpg', 'image', '1400 / 1000', 'Drawing set', 'Palmetto · A-7.2 · Enlarged Accessible Bathroom']
    ])
  },
  {
    id: 'p03', title: 'Purifying Façades x Studio RAP', year: '2026', discipline: 'Computational design · 3D ceramic printing',
    topics: ['clay-printing', 'robotic-fab', 'grasshopper', 'parametric', 'facade', 'toolpaths', 'research'],
    summary: 'Ocean Wave Ceramic Façade: my concept for a living façade on the Santa Monica Public Library, chosen as the project idea the workshop team developed with Studio RAP and carried from façade scale down to two full-size, robotically 3D-printed ceramic tiles.',
    details: 'The brief fixed a series of 120 mm transparent tubes in which algae grow and circulate; the ceramic had to be designed around them. I wrote the proposal and designed the geometry: the wave concept abstracts the shifting surface of the Pacific into a field of parametrically varied tiles, generated by a Grasshopper script I built, where scale, frequency, seed, amplitude and wave sharpness can be tuned while the tile backs stay flat for mounting. The tubes are recessed into the field so the assembly reads as one surface. The team took my design through three scales, the overall façade, a 1.5 × 1.5 m fragment around the tubes, and two adjacent tiles, which we printed in clay on the robot and then glazed.',
    specs: [['Role', 'Concept and proposal; tile geometry designed with Grasshopper scripting'],
      ['Workshop', 'Purifying Façade, SCI-Arc × Studio RAP (Rotterdam)'],
      ['Instructor', 'Lucas Ter Hall, Studio RAP'],
      ['Tools', 'Rhino + Grasshopper, robotic clay extrusion, glazing'],
      ['Scales', 'Façade · 1.5 × 1.5 m fragment · two full-size tiles']],
    cover: 'assets/projects/p03/tiles-pair.jpg',
    media: media('p03', [
      ['tiles-offset.jpg', 'image', '4 / 3', 'Overview', 'The two glazed tiles facing the camera, one set in front of the other, showing the wave relief in depth.', { full: true }],
      ['library-facade.jpg', 'image', '1814 / 867', 'Design', 'The proposal at building scale: the wave-tile façade and algae tubes across the upper façade of the Santa Monica Public Library.', { full: true }],
      ['facade-render.jpg', 'image', '2400 / 1637', 'Design', 'My façade-fragment render: the wave-tile field wraps the 120 mm algae tubes, which sit recessed in vertical channels.', { full: true }],
      ['grasshopper.jpg', 'image', '2600 / 1240', 'Design', 'Part of my Grasshopper script: bounding mass, offset surfaces and divisions that build each tile from the wave field.', { full: true }],
      ['print-layers.jpg', 'image', '4 / 3', 'Design', 'Sliced print layers for the two tiles: the contours the robot extrudes, layer by layer, to build the wave relief.', { full: true }],
      ['extrusion.mp4', 'video', '16 / 9', 'Robotic printing', 'Clay extruding from the robot’s nozzle, layer by layer.', { wide: true }],
      ['print-pair-robot.jpg', 'image', '3 / 4', 'Robotic printing', 'The two tiles printed side by side, still wet, beneath the extruder.'],
      ['print-greenware.jpg', 'image', '4 / 3', 'Robotic printing', 'Greenware before firing: the wave folds across both tiles so the rhythm carries from one to the next.', { wide: true }],
      ['print-cells.jpg', 'image', '3 / 4', 'Robotic printing', 'A fresh print from above, showing the internal cell structure.'],
      ['tiles-pair.jpg', 'image', '4 / 3', 'Results', 'The finished pair, glazed and fired, set side by side as on the façade.', { wide: true }],
      ['tiles-stacked.jpg', 'image', '3 / 4', 'Results', 'Stacked vertically, the fold continues across the joint between the two tiles.'],
      ['tiles-two-glazes.jpg', 'image', '4 / 3', 'Results', 'Two glaze finishes compared: an even blue, and one where the clay shows through along the print lines.', { wide: true }],
      ['glaze-seam.jpg', 'image', '3 / 4', 'Results', 'Close-up of the joint: printed layers and the glaze pooling in the folds.'],
      ['tiles-cells.jpg', 'image', '4 / 3', 'Results', 'The open tops show the internal cells that stiffen each printed wall.', { wide: true }],
      ['glaze-layers.jpg', 'image', '3 / 4', 'Results', 'Detail of the layer lines under glaze, the characteristic texture of 3D-printed ceramic.'],
      ['tile-closeup.jpg', 'image', '4 / 3', 'Results', 'A single tile up close: crests catch the light while the glaze darkens in the hollows.', { full: true }]
    ])
  },
  {
    id: 'p04', title: 'Design Development Project (DD)', year: '2026', discipline: 'Design development · Building systems',
    topics: ['drawings', 'structure', 'building-systems', 'framing', 'facade', 'cad', 'rendering', 'research'],
    summary: 'RE:STAGE, a performing-arts building on Valencia Street in Los Angeles (black-box theatre, rehearsal studio, classrooms and lecture hall, café and fabrication shop), taken through design development as an integrated set: structure, envelope, materials, MEP, life safety, accessibility, cost and carbon, documented in 66 sheets and two construction animations.',
    details: 'Working in a team, we developed a studio project into an integrated building: structural, material and cladding systems chosen through documented comparisons of cost, weight and performance; three façade chunks resolved in wall sections and details; egress, fire separation and ADA plans; solar, wind and natural-ventilation studies; energy and daylight outcomes before and after design changes; mechanical and acoustic systems; and a cost and embodied-carbon analysis with proposed reductions. Following the course’s hybrid format, the set pairs 24 × 36 sheets with animations that build the structure and assemble a façade chunk layer by layer.',
    specs: [['Course', 'AS3122 Design Development: Integrated Design Project, SCI-Arc'],
      ['Instructor', 'Herwig Baumgartner'],
      ['Consultants', 'Sophie Pennetier (structure), Jamey Lyzun, Arup (MEP)'],
      ['Team', 'Group of 9'],
      ['Site', 'Valencia St and 12th St, Los Angeles']],
    cover: 'assets/projects/p04/cover-chunk3-detail2.jpg',   // A9.12 Chunk 3 Detail 2, chunk and labels only
    // Whole sheets, two per row, in set order; the two animation sheets play their videos.
    layout: 'sheets',
    media: media('p04', [
      ['sheets/01.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · Sheet Index'],
      ['sheets/02.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A0.0 · Site Plan'],
      ['sheets/03.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · S1.0 · Structural Selection'],
      ['sheets/04.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · S1.1 · Structural Selection'],
      ['sheets/05.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · S1.2 · Structural Selection'],
      ['sheets/06.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · S2.0 · Structural Axonometric'],
      ['sheets/07.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · S2.1 · Measurable Outcome – Structure'],
      ['sheets/08.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · S2.2 · Measurable Outcome – Structure'],
      ['animation-structure.mp4', 'video', '3 / 2', 'Drawing set', 'RE:STAGE · S3.0 · Structural Animation'],
      ['sheets/10.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A1.0 · Ground Floor Plan'],
      ['sheets/11.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A1.1 · Second Floor Plan'],
      ['sheets/12.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A1.2 · Third Floor Plan'],
      ['sheets/13.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A1.3 · Fourth Floor Plan'],
      ['sheets/14.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A2.0 · Sections'],
      ['sheets/15.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A3.0 · Elevations'],
      ['sheets/16.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A4.0 · Material Selection'],
      ['sheets/17.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A4.1 · Material Selection'],
      ['sheets/18.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A4.2 · Material Selection'],
      ['sheets/19.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A5.0 · System Selection'],
      ['sheets/20.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A5.1 · System Selection'],
      ['sheets/21.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A5.2 · System Selection'],
      ['animation-chunk.mp4', 'video', '3 / 2', 'Drawing set', 'RE:STAGE · A6.0 · Animation, Chunk 1'],
      ['sheets/23.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A7.0 · Chunk Selection'],
      ['sheets/24.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A7.1 · Chunk 1 Wall Section 1'],
      ['sheets/25.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A7.11 · Chunk 1 Detail 1'],
      ['sheets/26.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A7.12 · Chunk 1 Detail 2'],
      ['sheets/27.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A7.13 · Chunk 1 Detail 3'],
      ['sheets/28.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A7.14 · Chunk 1 Detail 4'],
      ['sheets/29.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A7.2 · Chunk 1 Wall Section 2'],
      ['sheets/30.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A7.21 · Chunk 1 Detail 5'],
      ['sheets/31.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A7.22 · Chunk 1 Detail 6'],
      ['sheets/32.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A7.23 · Chunk 1 Detail 7'],
      ['sheets/33.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A7.24 · Chunk 1 Detail 8'],
      ['sheets/34.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A7.3 · Measurable Outcome – R-Value'],
      ['sheets/35.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A8.1 · Chunk 2 Wall Section'],
      ['sheets/36.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A8.11 · Chunk 2 Detail 1'],
      ['sheets/37.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A8.12 · Chunk 2 Detail 2'],
      ['sheets/38.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A8.13 · Chunk 2 Detail 3'],
      ['sheets/39.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A8.14 · Chunk 2 Detail 4'],
      ['sheets/40.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A9.1 · Chunk 3 Wall Section'],
      ['sheets/41.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A9.11 · Chunk 3 Detail 1'],
      ['sheets/42.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A9.12 · Chunk 3 Detail 2'],
      ['sheets/43.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A9.13 · Chunk 3 Detail 3'],
      ['sheets/44.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A10.0 · Egress and Occupancy Load'],
      ['sheets/45.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A10.1 · Egress and Occupancy Load'],
      ['sheets/47.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A11.0 · Reflected Ceiling Plan'],
      ['sheets/48.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A12.0 · Fire Separation Analysis'],
      ['sheets/49.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A13.0 · ADA Floor Plans & Details'],
      ['sheets/50.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A13.1 · ADA Floor Plans & Details'],
      ['sheets/51.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A13.2 · ADA Floor Plans & Details'],
      ['sheets/52.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · A13.3 · ADA Floor Plans & Details'],
      ['sheets/53.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · M1.0 · Solar and Wind Study'],
      ['sheets/54.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · M2.0 · Measurable Outcome – MEP'],
      ['sheets/55.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · M2.1 · Measurable Outcome – MEP'],
      ['sheets/56.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · M2.2 · Measurable Outcome – MEP'],
      ['sheets/57.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · M2.3 · Measurable Outcome – MEP'],
      ['sheets/58.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · M2.4 · Measurable Outcome – MEP'],
      ['sheets/59.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · M3.0 · Natural Ventilation'],
      ['sheets/60.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · M3.1 · Natural Ventilation'],
      ['sheets/61.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · M4.0 · Mechanical System'],
      ['sheets/62.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · M5.0 · Mechanical Diagram Axon'],
      ['sheets/63.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · M6.0 · Acoustic Diagram Axon'],
      ['sheets/64.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · DD1.0 · Costs Analysis'],
      ['sheets/65.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · DD2.0 · Embodied Carbon Improvements'],
      ['sheets/66.jpg', 'image', '3 / 2', 'Drawing set', 'RE:STAGE · DD2.1 · Carbon Analysis']
    ])
  },
  {
    id: 'p05', title: 'Robotics + Biopolymer Composites', year: '2026', discipline: 'Robotic fabrication · Biocomposites',
    topics: ['robotic-fab', 'toolpaths', 'material', 'research', 'facade'],
    cover: 'assets/projects/p05/robot-green-panel.jpg',   // hover image in the project list
    summary: 'An applied-studies workshop on blue biocomposites: building materials made from the side streams of California mariculture, such as mussel and oyster shells, tested through robotic 3D printing.',
    details: 'We developed our own biopolymer composite recipes from crushed, milled and graded shell, then printed them on an ABB arm with a paste extruder. The work moved from sourcing and processing the shell, through recipe and extrusion tests, to ribbed and lattice panels for façades, looking at how texture, surfacing and material variation affect both how a panel performs and how it reads.',
    specs: [['Course', 'Territorial Materials: Creating Blue Biocomposites in the Local Californian Ecology'],
      ['Instructors', 'Mette Ramsgaard Thomsen (Royal Danish Academy), Kai Johnson'],
      ['Tools', 'ABB robot, paste extruder, teach pendant, mill and sieves'],
      ['Team', 'Workshop of 22 participants']],
    media: media('p05', [
      ['extruder-green-wide.jpg', 'image', '4 / 3', 'Overview', 'The ABB arm printing a biocomposite panel: a paste extruder lays down a branching, ribbed lattice in a green shell-aggregate mix.', { full: true }],
      ['crushing-shells.mp4', 'video', '16 / 9', 'Material', 'Processing a side stream: discarded bivalve shells crushed by hand before milling.', { wide: true }],
      ['mussel-shells.jpg', 'image', '3 / 4', 'Material', 'Feedstock: mussel shells, a by-product of mussels farmed along the California coast, collected for aggregate.'],
      ['shell-grinder.jpg', 'image', '3 / 4', 'Material', 'Shell milled to powder. Particle size governs how the paste extrudes and how the surface finishes.'],
      ['sieving.jpg', 'image', '3 / 4', 'Material', 'Sieving the milled shell to a consistent grading before mixing.'],
      ['recipe-aggregates.jpg', 'image', '3 / 4', 'Material', 'Recipe development: graded shell aggregates and binders measured out for test batches.'],
      ['toolpath-elevation.jpg', 'image', '600 / 321', 'Toolpath', 'Panel toolpath (red) beside the printed-bead mesh it produces, in elevation: horizontal bands and vertical ribs interlock into one printable lattice.', { full: true }],
      ['toolpath-axon.jpg', 'image', '600 / 386', 'Toolpath', 'The same panel in axonometric: toolpath and resulting bead geometry side by side.', { full: true }],
      ['robot-track.jpg', 'image', '4 / 3', 'Robotic printing', 'The ABB industrial arm on its linear track: the rail extends the reach so long panels print in one setup.', { full: true }],
      ['extrusion.mp4', 'video', '9 / 16', 'Robotic printing', 'Paste extruding from the robot-mounted nozzle.'],
      ['robot-green-panel.jpg', 'image', '3 / 4', 'Robotic printing', 'The end-effector, a cartridge paste extruder, over a finished green panel.'],
      ['extruder-ribbed.jpg', 'image', '27 / 40', 'Robotic printing', 'Printing the grey ribbed panel: the nozzle traces each fin contour layer by layer.'],
      ['nozzle-lattice.jpg', 'image', '3 / 4', 'Robotic printing', 'The extruder laying down a lattice layer. Bead width and overlap set the panel’s openness.'],
      ['robot-wrist.jpg', 'image', '3 / 4', 'Robotic printing', 'The robot wrist and tool flange, with the extruder’s air and signal lines routed along the arm.'],
      ['printing-panel.jpg', 'image', '3 / 4', 'Robotic printing', 'A ribbed panel mid-print, layers stacking along the curved fins.'],
      ['printing-ribs.jpg', 'image', '4 / 3', 'Robotic printing', 'Printing a ribbed panel: fins built up layer by layer from a single base contour.', { full: true }],
      ['green-panel.jpg', 'image', '4 / 3', 'Results', 'The finished green panel: a ribbed, branching lattice on a printed base frame.', { full: true }],
      ['green-detail.jpg', 'image', '3 / 4', 'Results', 'Detail of the cured green mix. The shell aggregate stays visible in every bead.'],
      ['rib-detail.jpg', 'image', '3 / 4', 'Results', 'Layer lines and fin geometry after curing.'],
      ['measured-panel.jpg', 'image', '9 / 16', 'Results', 'Measuring a finished lattice panel against its toolpath dimensions.'],
      ['material-swatches.jpg', 'image', '9 / 16', 'Results', 'Test swatches: one relief printed in three mixes to compare colour, texture and finish.'],
      ['panel-display.jpg', 'image', '3 / 4', 'Results', 'Finished panels in raking light: at façade scale the relief reads as texture.'],
      ['tile-shadow.jpg', 'image', '3 / 4', 'Results', 'A single tile in direct sun, shading itself with its own relief.']
    ])
  },
  {
    id: 'p06', title: 'Earth as Object', year: '2026', discipline: '3D scanning · 3D modeling · Formwork fabrication',
    topics: ['material', 'research', 'cad', 'dfm'],
    summary: 'A hybrid object of rammed earth and found rock, designed and built by a team of four in the seminar Earth as Object: Rammed Earth, Rocks and the Geology of Time.',
    details: 'The seminar treated geology as a design project: framing, encasing and juxtaposing irregular found rock with constructed form. We surveyed rocks from every side, designed the object and its formwork digitally, then built an MDF mold, rammed earth into it in compacted lifts around steel reinforcement, and struck the formwork to reveal the strata. Working from drawing to model to full-scale casting tested how a raw, imprecise material translates into a precise digital workflow of fabrication, forming and assembly.',
    specs: [['Course', 'Earth as Object: Rammed Earth, Rocks & the Geology of Time, SCI-Arc applied studies seminar'],
      ['Instructor', 'Marcelo Spina, with Sanghyun Suh'],
      ['Tools', '3D scanning, Rhino 3D modeling, MDF formwork, rammed earth, steel reinforcement'],
      ['Team', 'Group of 4']],
    cover: 'assets/projects/p06/cover-object-front.jpg',   // 4:3, whole model in frame
    media: media('p06', [
      ['object-front-wide.jpg', 'image', '1086 / 960', 'Overview', 'The finished object: rammed-earth slabs leaning into one another around found rock.', { full: true }],
      ['drawing-exploded.jpg', 'image', '2600 / 1423', 'Drawings', 'Exploded axonometrics of the components and how they stack and lean together.', { full: true }],
      ['drawing-view-a.jpg', 'image', '3 / 4', 'Drawings', 'Line drawing: the rock nested in the angle between the slabs.'],
      ['drawing-view-b.jpg', 'image', '3 / 4', 'Drawings', 'Top view: the layered slab edges and the rock between them.'],
      ['drawing-view-c.jpg', 'image', '3 / 4', 'Drawings', 'Line drawing from a third angle, showing the base and leaning planes.'],
      ['model-scanned-rocks.jpg', 'image', '1319 / 674', 'Design', '3D model: the layered slabs with the found rocks placed in as 3D-scanned meshes.', { full: true }],
      ['pigment-layers.jpg', 'image', '2600 / 1452', 'Design', 'Layering recipe for each slab: pigment mix per lift (5% and 15% pigment, with 5% or 10% black) and each layer’s volume in cubic inches.', { full: true }],
      ['formwork-model.jpg', 'image', '3 / 2', 'Design', 'Digital formwork model: each mold part colour-coded for cutting and assembly.', { wide: true }],
      ['rock-survey.jpg', 'image', '3 / 4', 'Design', 'Rock survey: found rocks recorded from the top, bottom and each elevation, compared at scale.'],
      ['formwork-build.jpg', 'image', '4 / 3', 'Fabrication', 'Cutting and screwing together the MDF formwork.', { wide: true }],
      ['formwork-upright.jpg', 'image', '3 / 4', 'Fabrication', 'An angled mold assembled on the bench, ready to be filled.'],
      ['formwork-bench.jpg', 'image', '3 / 4', 'Fabrication', 'The mold from another side, showing its tilted walls.'],
      ['ramming.mp4', 'video', '9 / 10', 'Fabrication', 'Ramming earth into the formwork in compacted lifts around steel reinforcement.'],
      ['object-detail.jpg', 'image', '3 / 4', 'Fabrication', 'The struck surface: compaction layers read as artificial strata.'],
      ['object-gallery.jpg', 'image', '3 / 2', 'Results', 'On the floor, showing the slabs’ layered strata and the found rock between them.', { wide: true }],
      ['object-side.jpg', 'image', '3 / 4', 'Results', 'Side view, with the slabs leaning against one another.'],
      ['exhibition.jpg', 'image', '4 / 3', 'Results', 'On show in the end-of-term exhibition.', { full: true }],
    ])
  }
];

// Levels: 1 introduced · 2 proficient · 3 expert. Drawn from the resume; adjust as you see fit.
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
    { title: 'Teaching Assistant, Seminar', org: 'SCI-Arc', place: 'Los Angeles, CA', date: '2025–2026', notes: [] },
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
  // Header carousel on the About tab. Placeholders until real photos are added.
  gallery: Array.from({ length: 6 }, (_, i) => ({ src: null, caption: `Placeholder ${String(i + 1).padStart(2, '0')} · studio, shop or fabrication photo` }))
};
