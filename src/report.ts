export const role = "Senior Researcher / Chief Researcher";

export const slides = [
  { section: "Opening", title: "2026 Year-End Performance Report", hold: 6500, transition: 1400 },
  {
    section: "My role & responsibilities",
    title: "EM system software development",
    hold: 5500,
    transition: 1500,
  },
  {
    section: "Main project",
    title: "A new Electronic Monitoring system",
    hold: 6800,
    transition: 1500,
  },
  {
    section: "Development journey",
    title: "Three development phases",
    hold: 5300,
    transition: 1300,
  },
  {
    section: "Phase 01 · March–September",
    title: "Initial development",
    hold: 6000,
    transition: 1400,
  },
  {
    section: "Phase 02 · Post-SAFES",
    title: "Evaluation & improvement",
    hold: 5500,
    transition: 1500,
  },
  { section: "Phase 03", title: "Certification & validation", hold: 6000, transition: 1500 },
  {
    section: "2026 achievements",
    title: "Individual & team achievements",
    hold: 5400,
    transition: 1500,
  },
  {
    section: "2027 main objective",
    title: "Full fleet transition to the new EM system",
    hold: 5600,
    transition: 1500,
  },
  { section: "2027 deployment", title: "Implementation roadmap", hold: 8000, transition: 1500 },
  {
    section: "Beyond project delivery",
    title: "Stretch goals & personal direction",
    hold: 5600,
    transition: 1500,
  },
  {
    section: "Building a stronger product organization",
    title: "Suggestions & recommendations",
    hold: 8000,
    transition: 1600,
  },
  { section: "Closing", title: "Long-term direction", hold: 10000, transition: 1500 },
] as const;

export const responsibilities = [
  ["Software development", "Develop and implement core EM software."],
  ["Company R&D", "Participate in broader company research and development."],
  [
    "Technical & product development",
    "Contribute to technical work, system integration and product development.",
  ],
] as const;

export const products = [
  ["EM / EMR", "Onboard vessel system", "Recording, detection and data collection."],
  ["REM", "Shore-based monitoring", "Remotely monitor the status of onboard devices."],
  ["EMP", "Data platform", "Ingest, process and manage data, and generate reports."],
] as const;

export const development = [
  [
    "Initial development",
    "March–September",
    "Software development, system integration and the SAFES demonstration.",
  ],
  [
    "Evaluation & improvement",
    "Post-SAFES",
    "Feedback analysis, benchmarking and system enhancements.",
  ],
  [
    "Certification & validation",
    "Expected December 2026",
    "External testing, documentation and NET submission.",
  ],
] as const;

export const initialWork = [
  "Primary software development.",
  "Core functionality implementation.",
  "System integration.",
  "SAFES conference preparation and demonstration.",
];

export const improvements = [
  ["Feedback analysis", "Analyze conference feedback."],
  ["Benchmarking", "Compare with other EM systems."],
  ["Gap identification", "Identify improvement opportunities."],
  ["System enhancement", "Develop improvements and additional features."],
] as const;

export const validation = [
  ["Specification", "Align system features with NET certification specifications."],
  ["Test preparation", "Prepare individual feature tests."],
  ["KOTCA testing", "Collaborate with KOTCA on external testing and benchmarking."],
  ["Documentation", "Document external test results."],
  ["NET submission", "Submit test results to NET."],
] as const;

export const contributions = [
  "Served as the primary software developer for the EM system.",
  "Implemented core functionality.",
  "Integrated software and resolved technical issues.",
  "Improved the system and validated its behavior.",
  "Provided technical support for certification preparation.",
];

export const achievements = [
  "Developed and demonstrated the system.",
  "Conducted external testing and evaluation.",
  "Coordinated certification preparation.",
  "Completed certification requirements.",
];

export const vesselTesting = [
  "Deploy on selected vessels.",
  "Validate installation procedures.",
  "Evaluate reliability in real-world operation.",
  "Identify hardware and software compatibility issues.",
  "Collect operational feedback.",
  "Improve system stability.",
];

export const fleetDeployment = [
  "Gradually replace legacy systems.",
  "Expand deployment across the fleet.",
  "Target complete replacement across approximately 200 vessels.",
  "Monitor deployment and operational performance.",
];

export const stretchGoals = [
  "Secure at least one international client.",
  "Achieve an international pilot deployment or commercial adoption.",
  "Expand deployment beyond the existing fleet.",
];

export const personalGoals = [
  ["Technical ownership", "Take greater ownership of technical direction."],
  ["Product decisions", "Help decide which features to build and prioritize."],
  ["Business alignment", "Connect technical development with business objectives."],
  ["Research & strategy", "Contribute to research and product strategy."],
  [
    "Technical leadership",
    "Strengthen independent decision-making and contribute beyond software implementation.",
  ],
] as const;

export const companyVision = [
  "Build a shared understanding of the company vision across teams.",
  "Help employees see how their work supports company objectives.",
  "Encourage independent thinking and decision-making.",
  "Align daily development work with long-term company goals.",
];

export const softwareBenefits = [
  "Flexible hardware configurations",
  "Expanded customer reach",
  "Software licensing opportunities",
  "Improved scalability and reusability",
  "Reusable platforms for future smart devices",
];

export const longTerm = [
  "Develop reusable software platforms.",
  "Expand product capabilities beyond individual projects.",
  "Support a scalable product development and production ecosystem.",
];

export const closingMilestones = [
  ["2026", "Develop and certify the EM system."],
  ["2027", "Deploy into production and achieve full fleet transition."],
  ["Long-term", "Build scalable software platforms and advance SUNCOM’s smart-device vision."],
] as const;
