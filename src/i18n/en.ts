import type { Dict } from './types';

const en: Dict = {
  htmlLang: 'en',
  langName: 'English',
  name: ['Vladyslava', 'Meshcheriakova'],
  meta: {
    title: 'Vladyslava Meshcheriakova — Mechanical Engineering, Materials, Simulation',
    description:
      'Portfolio of Vladyslava Meshcheriakova: a gyroid structure from 3D scan to flow simulation, additive manufacturing and materials testing, electrochemical corrosion measurements.',
  },
  ui: {
    skip: 'Skip to content',
    menu: 'Menu',
    language: 'Language',
    brandSub: 'Portfolio · Mechanical engineering',
    nav: { exhibits: 'Exhibits', path: 'Path', about: 'About', contact: 'Contact', media: 'Media' },
    toProject: 'See the exhibit',
    step: 'Step',
    figure: 'Fig.',
    backToTop: 'Back to top',
  },
  hero: {
    kicker: 'A small exhibition of engineering research',
    role: 'Mechanical engineering · Materials · Additive manufacturing · Simulation',
    lead: 'One part, five states: from the real object to the flow simulation.',
    pause: 'Pause animation',
    play: 'Play animation',
    stagesLabel: 'States of the part',
    scrollHint: 'Scroll',
    source: 'Figures from the research internship at BTU Cottbus-Senftenberg, 2025',
    stages: [
      {
        title: 'Part',
        text: 'Cylindrical anode with a gyroid structure. Outlined in orange: the unit cell under study.',
        alt: 'Photo of a metal cylindrical anode with wave-shaped openings forming a gyroid structure; one unit cell is outlined in orange.',
      },
      {
        title: 'Surface',
        text: 'Topography of the cell on a Keyence VHX-7000 digital microscope, ×200. Red: highest points, blue: lowest.',
        alt: 'Colour height map of the cell surface at 200× magnification, colour scale from red to blue.',
      },
      {
        title: 'Scan',
        text: '3D scan with ATOS structured light. The part was sprayed matte white beforehand.',
        alt: 'White 3D scan model of the perforated cylinder on a blue background.',
      },
      {
        title: 'CAD',
        text: 'Unit cell rebuilt from the scan as a solid model in Autodesk Inventor.',
        alt: 'Grey CAD solid model of the unit cell with curved surfaces on a blue background.',
      },
      {
        title: 'Flow',
        text: 'Water flow through the cell in ANSYS CFX: streamlines coloured by velocity.',
        alt: 'ANSYS view of coloured streamlines inside the cell volume with a velocity scale from blue to red.',
      },
    ],
  },
  intro: {
    label: 'About the exhibition',
    heading: 'I combine materials testing in the lab with digital modelling.',
    paragraphs: [
      'I studied industrial mechanical engineering at Kharkiv National Automobile and Highway University (KhNADU) and completed my bachelor’s degree. As an exchange student at BTU Cottbus-Senftenberg, I worked on manufacturing technology and materials science: from 3D scanning, CAD and flow simulation to electrochemical measurements.',
      'I am interested in manufacturing, technical development, process optimisation and applied research. I am currently learning German at the BTU Studienkolleg and preparing for further studies in Germany.',
    ],
    portraitAlt:
      'Portrait of Vladyslava Meshcheriakova: a young woman with shoulder-length wavy light-brown hair and a black top against a light background, smiling slightly.',
    portraitCaption: 'Vladyslava Meshcheriakova, Cottbus',
    facts: [
      { k: 'Studies', v: 'Bachelor in Mechanical Engineering, KhNADU (Kharkiv)' },
      { k: 'Exchange', v: 'BTU Cottbus-Senftenberg, Erasmus+' },
      { k: 'Focus', v: 'Materials engineering, additive manufacturing, joining technology, electrochemistry' },
      { k: 'Languages', v: 'Ukrainian (native), Russian (fluent), English (B2), German (preparing for B2)' },
    ],
  },
  exhibits: {
    label: 'Exhibits',
    heading: 'Three projects, shown with the original figures from reports and presentations.',
    keys: { context: 'Setting', date: 'Period', methods: 'Methods', tools: 'Tools' },
    resultLabel: 'Result',
    gyroid: {
      kicker: 'Exhibit 01 · Research internship',
      title: 'Gyroid structure: from scan to flow',
      context: 'Research internship (module 13641), BTU Cottbus-Senftenberg',
      date: '02/2025',
      methods: 'Digital microscopy, roughness measurement, nanoindentation, sample preparation, 3D scanning, CAD, CFD',
      tools: 'Keyence VHX-7000, Nano Indenter G200X, ATOS, MeshMixer, Autodesk Inventor, ANSYS Workbench (CFX)',
      intro:
        'The goal was to study a cylindrical component with evenly distributed openings, a gyroid structure, and to simulate water flow through its unit cell.',
      steps: [
        {
          title: 'Measure roughness',
          text: 'Roughness measured along 14 lines. Chosen for the simulation: ×200 with Ra = 0.012 µm. The larger field is more representative than ×500 (Ra = 0.008 µm).',
          alt: 'Keyence VHX-7000 digital microscope in the lab, a magnified metal surface on the screen.',
        },
        {
          title: 'Prepare for scanning',
          text: 'Metal reflects structured light, so the part was sprayed matte white before the ATOS scan.',
          alt: 'Perforated metal cylinder sprayed white, standing on a light table.',
        },
        {
          title: 'Clean the mesh',
          text: 'In MeshMixer: triangles reduced, scan artefacts smoothed, the unit cell isolated.',
          alt: 'Simplified white triangle mesh of a section of the gyroid structure on a blue background.',
        },
        {
          title: 'Rebuild the cell',
          text: 'In Autodesk Inventor the mesh was converted to a solid, outlines projected, surfaces built with Loft and mirrored.',
          alt: 'Grey CAD cell overlaid on the turquoise scan mesh of the structure.',
        },
        {
          title: 'Mesh for CFD',
          text: 'Tetrahedral mesh refined near the walls; inlet and outlet defined, no-slip walls, water as the fluid.',
          alt: 'Tetrahedral mesh of the cell volume in ANSYS with a scale bar in metres.',
        },
        {
          title: 'Evaluate the flow',
          text: 'Streamlines show velocity and separation zones, starting points for optimisation.',
          alt: 'Coloured streamlines through the cell volume in ANSYS CFX, fast flow in red at the inlet, slow flow in blue.',
        },
      ],
      result:
        'Measurement and computation complement each other: the measured surface roughness feeds into the flow analysis. The work also included nanoindentation and metallographic sample preparation (cutting, mounting, grinding, polishing).',
    },
    werkstoff: {
      kicker: 'Exhibit 02 · Additive manufacturing',
      title: 'From CAD model to materials testing',
      context: 'Module 11173 “Additive Manufacturing Processes”, Chair of Joining and Welding Technology, BTU Cottbus-Senftenberg',
      date: '02/2025',
      methods: 'NURBS modelling, slicing, FDM printing, selective laser melting (SLM), microscopy, Vickers hardness testing, tensile testing',
      tools: 'Rhino 8, Original Prusa i3 MK3, REALizer SLM 125, Keyence VHX-7000, DuraScan',
      intro:
        'The task: choose a building, model it, prepare it for printing and examine printed metal samples. The choice was the Opus building in Dubai by Zaha Hadid, a cube with a free-form void at its centre.',
      steps: [
        {
          title: 'Model',
          text: 'Modelled in Rhino 8. The base turned out not to be a square but a slightly deformed parallelepiped; the proportions were adjusted.',
          alt: 'Wireframe model of the Opus building: a box with a curved void in the middle.',
        },
        {
          title: 'Print a prototype',
          text: 'Polymer prototype printed with FDM on an Original Prusa i3 MK3.',
          alt: 'Blue 3D-printed model of a cube with a curved opening on a desk.',
        },
        {
          title: 'Laser-melt metal',
          text: 'Selective laser melting (SLM) on a REALizer SLM 125; tensile specimens to DIN 50125.',
          alt: 'REALizer SLM 125 metal 3D printer in the lab.',
        },
        {
          title: 'Examine the microstructure',
          text: 'SLM-made 316L shows columnar grains, melt-pool boundaries and cellular substructures.',
          alt: 'Keyence VHX-7000 digital microscope with a monitor on a lab bench.',
        },
        {
          title: 'Hardness and tensile test',
          text: 'Vickers hardness (HV 0.5, 10 s) on a DuraScan; strength and elongation in the tensile test.',
          alt: 'DuraScan micro-hardness tester with control screen in the lab.',
        },
      ],
      result:
        'SLM-made 316L was harder and stronger than conventionally produced steel, but less ductile. Post-processing such as heat treatment or HIP is therefore essential.',
      seminar:
        'Also: a seminar talk in joining technology (07/2024) on multi-material wire arc additive manufacturing, comparing multi-wire, cored-wire and stranded-wire WAAM.',
    },
    korrosion: {
      kicker: 'Exhibit 03 · Electrochemistry',
      title: 'How corrosion-resistant is which steel?',
      context: 'Internship, Panta Rhei gGmbH, Cottbus',
      date: '05/2025 – 07/2025',
      methods: 'Linear sweep voltammetry, Tafel analysis, three-electrode cell',
      tools: 'Metrohm Autolab PGSTAT101 potentiostat, NOVA 2.1, handheld refractometer, Excel',
      intro:
        'Samples: galvanised steel DX56+Z (flat, structured, structured and welded), cold-rolled steel DC04 and stainless steel 304 in a 3% NaCl solution.',
      assemblyTitle: 'Assembling the flat cell in six steps',
      assembly: [
        { text: 'Lower holder with seal', alt: 'Grey lower part of the sample holder with a sealing ring and three threaded studs, a glass cylinder and wing nuts beside it.' },
        { text: 'Place the sample', alt: 'Round, flat metal sample lying on the lower part of the holder.' },
        { text: 'Set the glass cylinder', alt: 'Glass cylinder standing on the sample between the threaded studs.' },
        { text: 'Fit the upper flange', alt: 'Upper flange slid over the glass cylinder, holder seen from above at an angle.' },
        { text: 'Check the seal seating', alt: 'Close-up of the flange, a threaded stud and the base of the cylinder.' },
        { text: 'Tighten the wing nuts', alt: 'Fully assembled measuring cell with glass cylinder and wing nuts.' },
      ],
      figures: {
        refractometer: {
          text: 'Concentration of the NaCl solution checked with a handheld refractometer.',
          alt: 'View through a refractometer eyepiece: a scale with a light-dark boundary.',
        },
        faraday: {
          text: 'Connected cell in the Faraday cage: working electrode red, reference blue, counter electrode black, ground green.',
          alt: 'Measuring cell with electrodes and coloured cables inside a metal Faraday cage.',
        },
      },
      chart: {
        title: 'Tafel curves of three structured samples',
        note: 'Drawn from the vector data of the original chart in the report.',
        x: 'log(i / A·cm⁻²)',
        y: 'Potential (V vs. Ref)',
        series: { s304: 'Stainless 304', dc04: 'DC04', dx56: 'DX56+Z' },
        desc: 'Line chart: the stainless 304 curve lies highest, at about −0.1 to −0.3 V; DC04 at about −0.5 to −0.7 V; DX56+Z lowest, at about −0.9 to −1.1 V.',
      },
      findings: [
        'Stainless steel 304 showed the highest corrosion resistance, followed by DC04; DX56+Z was the least resistant.',
        'Structured samples placed convex side down give more stable, more readable curves.',
        'Even small scratches or reused samples distort the curve; of the reference electrodes tested, three were suitable.',
        'The work produced a step-by-step manual for future users of the cell.',
      ],
    },
  },
  path: {
    label: 'Path',
    heading: 'Studies, exchange, research, practice.',
    items: [
      { date: '09/2021 – 06/2025', org: 'Kharkiv National Automobile and Highway University (KhNADU)', role: 'Bachelor in Mechanical Engineering', text: 'I studied industrial mechanical engineering and completed my bachelor’s degree.' },
      { date: '04/2024 – 09/2025', org: 'BTU Cottbus-Senftenberg', role: 'Exchange student', text: 'During the exchange I worked on manufacturing technology and materials science.' },
      { date: '02/2025', org: 'BTU Cottbus-Senftenberg', role: 'Additive manufacturing course', text: 'I modelled the Opus building and tested individual metal samples.', link: 'werkstoff' },
      { date: '02/2025', org: 'BTU Cottbus-Senftenberg', role: 'Research internship', text: 'I scanned the gyroid structure, rebuilt the cell and simulated the water flow.', link: 'gyroid' },
      { date: '05/2025 – 07/2025', org: 'Panta Rhei gGmbH', role: 'Intern · Materials and joining technology', text: 'I carried out electrochemical measurements and documented the data.', link: 'korrosion' },
      { date: 'since 10/2026', org: 'BTU Cottbus-Senftenberg', role: 'Studienkolleg · “Brücke zum Studium” programme', text: 'I am learning German and preparing for further studies at a German university.' },
    ],
  },
  about: {
    label: 'About',
    heading: 'Beyond the lab: video and social media.',
    text: 'I edit videos and run social media channels: concept, filming, editing and publishing.',
    media: [
      { date: '2020 – 2024', text: 'Own TikTok projects: concept, filming and editing of short videos, over 2,000 followers in total' },
      { date: '09/2022 – 03/2023', text: 'Video editing for a YouTube channel, freelance' },
      { date: '09/2021 – 09/2024', text: 'BigBenClub: running the Instagram page and organising events' },
      { date: '09/2020 – 06/2021', text: 'Lyceum No. 107: social media internship, Telegram channel with over 1,500 subscribers' },
    ],
    toolsLabel: 'Toolbox',
    tools: [
      { k: 'Design & simulation', v: 'AutoCAD, Autodesk Inventor, Rhino 8, MeshMixer, ANSYS, Simufact Additive' },
      { k: 'Lab & measurement', v: 'Potentiostat with NOVA, digital microscope, ATOS 3D scanner, hardness testing, nanoindentation, metallography' },
      { k: 'Media & office', v: 'Adobe Premiere Pro, CapCut, Sony Vegas, Adobe Photoshop, Microsoft Office' },
    ],
  },
  contact: {
    label: 'Contact',
    heading: 'I’m happy to hear about internships, working-student positions and mechanical engineering projects.',
    email: 'Send an email',
    location: 'Cottbus, Germany',
  },
  footer: {
    note: 'Figures from my own project reports and presentations.',
  },
  mediaPage: {
    title: 'Media',
    heading: 'Video and social media',
    intro: 'Selected work in video editing and social media.',
  },
};

export default en;
