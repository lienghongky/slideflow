export const reportTitle = "2026 Year-End Work Report";
export const position = "Senior Researcher / Chief Researcher";
export const department = "R&D Department";

export const slides = [
  { id: "cover", section: "Opening", title: reportTitle, hold: 7800, transition: 1700 },
  { id: "em", section: "Product & UI architecture", title: "Electronic Monitoring System", hold: 9600, transition: 1700 },
  { id: "role", section: "1 · Basic Information", title: "My role and responsibilities", hold: 8000, transition: 1400 },
  { id: "development", section: "2 · Key Achievements in 2026", title: "Next-generation EM system", hold: 7000, transition: 1500 },
  { id: "legacy", section: "2 · Key Achievements in 2026", title: "Legacy system maintenance", hold: 7000, transition: 1400 },
  { id: "evaluation", section: "2 · Key Achievements in 2026", title: "Evaluation and certification", hold: 8500, transition: 1500 },
  { id: "challenges", section: "3 · Challenges and Improvement Measures", title: "Challenges and solutions", hold: 8500, transition: 1500 },
  { id: "readiness", section: "3 · Challenges and Improvement Measures", title: "What remains before production", hold: 8000, transition: 1500 },
  { id: "fleet", section: "4 · 2027 Work Plan", title: "Full fleet transition", hold: 6500, transition: 1600 },
  { id: "deployment", section: "4 · 2027 Work Plan", title: "Test, then deploy", hold: 8500, transition: 1500 },
  { id: "growth", section: "4 · 2027 Work Plan", title: "Expand reach and ownership", hold: 8500, transition: 1500 },
  { id: "vision", section: "5 · Recommendations", title: "Shared direction and ownership", hold: 8500, transition: 1500 },
  { id: "strategy", section: "5 · Recommendations", title: "Collaboration and software strategy", hold: 8500, transition: 1600 },
  { id: "closing", section: "Closing", title: "From development to delivery", hold: 10000, transition: 1500 },
] as const;

export type SlideId = (typeof slides)[number]["id"];

export const responsibilities = [
  "Primary responsibility for Electronic Monitoring (EM) system software development.",
  "Software architecture, core functionality and system integration.",
  "Maintenance and improvement of existing EM systems.",
  "AI technology development and technical problem-solving.",
  "Participation in company R&D and new product development.",
];

export const achievements = [
  {
    category: "New Assignment",
    task: "Next-Generation EM System Development",
    result:
      "Developed core software functionality, established system architecture and integrated software/hardware components. Prepared the new EM system for SAFES demonstration.",
  },
  {
    category: "Ongoing",
    task: "Legacy EM System Maintenance & Analysis",
    result:
      "Maintained existing EM software, addressed operational issues, analyzed system architecture and identified technical limitations and improvement opportunities.",
  },
  {
    category: "New / Ongoing",
    task: "System Evaluation & Improvement",
    result:
      "Analyzed external feedback, conducted system benchmarking, identified performance gaps and implemented system enhancements and additional features.",
  },
  {
    category: "New / Ongoing",
    task: "NET Certification Preparation",
    result:
      "Aligned system specifications with NET requirements, prepared feature-level testing, supported external evaluation with KOTCA and prepared technical documentation.",
  },
];

export const challenges = [
  {
    issue: "Legacy system limitations and ongoing maintenance requirements.",
    response:
      "Maintained operational continuity while analyzing existing architecture, workflows and technical weaknesses.",
  },
  {
    issue: "Identifying appropriate improvements for the new EM system.",
    response:
      "Used demonstration feedback and benchmarking to identify gaps and prioritize system enhancements.",
  },
  {
    issue: "Aligning software functionality with certification requirements.",
    response:
      "Improved specification alignment, feature-level testing, external evaluation and technical documentation.",
  },
  {
    issue: "Ensuring production readiness and real-world compatibility.",
    response:
      "Planned real-vessel validation, hardware/software compatibility testing and operational reliability improvements.",
  },
];

export const outstanding = [
  {
    item: "NET certification outcome",
    action: "Follow up on certification results and address any remaining technical requirements.",
  },
  {
    item: "Real-vessel validation",
    action: "Deploy on selected vessels and verify real-world operational reliability.",
  },
  {
    item: "Hardware/software compatibility",
    action: "Validate installation procedures and resolve compatibility issues.",
  },
  {
    item: "Fleet-wide transition readiness",
    action: "Establish phased deployment procedures and improve overall system stability.",
  },
];

export const workPlan = [
  {
    category: "Planned – First 3 Months",
    activity: "Real-Vessel Transition Testing",
    plan: "Deploy on selected vessels, validate installation procedures, evaluate operational reliability, identify compatibility issues and improve system stability.",
  },
  {
    category: "Planned – Following 6 Months",
    activity: "Fleet-Wide Deployment",
    plan: "Gradually replace legacy EM systems and target complete transition across approximately 200 existing vessels.",
  },
  {
    category: "Planned – Stretch Goal",
    activity: "International Market Expansion",
    plan: "Pursue at least one international client and achieve an international pilot deployment or commercial adoption.",
  },
  {
    category: "Ongoing",
    activity: "Technical Ownership & Product Development",
    plan: "Take greater ownership of technical direction, contribute to product decisions and develop reusable software capabilities.",
  },
];

export const recommendations = [
  {
    title: "Clear Strategic Direction",
    points: [
      "Establish a clear understanding of the company's long-term vision and strategic priorities.",
      "Help employees understand how individual assignments contribute to larger company objectives.",
    ],
  },
  {
    title: "Greater Technical Ownership",
    points: [
      "Encourage independent technical thinking and decision-making.",
      "Allow developers to participate more actively in technical direction, feature prioritization and product decisions.",
    ],
  },
  {
    title: "Cross-Functional Collaboration",
    points: [
      "Strengthen coordination between software, hardware and other relevant departments.",
      "Support efficient real-vessel testing, system integration and deployment preparation.",
    ],
  },
  {
    title: "Software-Centric Product Strategy",
    points: [
      "Maintain existing integrated hardware and software products.",
      "Explore opportunities for independent software licensing with compatible third-party hardware.",
      "Develop reusable software platforms that can support future smart-device products.",
    ],
  },
];
