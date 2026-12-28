export const navItems = [
  { label: "About", id: "about" },
  { label: "Updates", id: "updates" },
  { label: "Education", id: "education" },
  { label: "Publications", id: "publications" },
  { label: "Teaching", id: "teaching" },
  { label: "CV", id: "cv" },
  { label: "Misc", id: "misc" },
] as const;

export const sectionIds = navItems.map((item) => item.id);

export interface UpdateItem {
  date: string;
  html: string;
}

// Chronological updates (YYYY.MM). Add new milestones (e.g., internship onboarding, paper acceptances) at the top.
export const updates: UpdateItem[] = [
  {
    date: "2026.09",
    html: `Started M.Sc. in Big Data Technology at <strong>HKUST</strong>.`,
  },
  {
    date: "2026.07",
    html: `Graduated from <strong>CUHK-Shenzhen</strong> with a B.Eng. in Computer Science and Engineering (<em>Outstanding Graduate</em>).`,
  },
  {
    date: "2026.05",
    html: `<a href="https://icml.cc/virtual/2026/poster/60755" target="_blank" rel="noopener noreferrer">SimulCost</a> was accepted to <strong>ICML 2026</strong>.`,
  },
  {
    date: "2025.08",
    html: `<a href="https://aclanthology.org/2025.findings-emnlp.556/" target="_blank" rel="noopener noreferrer">Both Text and Images Leaked!</a> was accepted to <strong>EMNLP 2025 Findings</strong>.`,
  },
  {
    date: "2025.06",
    html: `<a href="https://icml.cc/virtual/2025/51035" target="_blank" rel="noopener noreferrer">Both Text and Images Leaked!</a> was selected for an <strong>Oral</strong> presentation at the <strong>ICML 2025 DIG-BUGs Workshop</strong>.`,
  },
  {
    date: "2025.03",
    html: `Joined <strong>UC San Diego</strong> as an exchange student, working with <a href="https://roseyu.com/" target="_blank" rel="noopener noreferrer">Prof. Rose Yu</a> and <a href="https://eydcao.github.io/" target="_blank" rel="noopener noreferrer">Dr. Yadi Cao</a>.`,
  },
];
