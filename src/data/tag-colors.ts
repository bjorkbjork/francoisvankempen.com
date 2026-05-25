// GitHub linguist colours for languages, brand colours for tools/infra
export const tagColors: Record<string, string> = {
  // Languages (GitHub linguist)
  'Python': '#3572A5',
  'Rust': '#dea584',
  'TypeScript': '#3178C6',
  'C#': '#178600',
  'Kotlin': '#A97BFF',
  'JavaScript': '#f1e05a',
  'PHP': '#4F5D95',
  'HTML': '#e34c26',
  'CSS': '#663399',
  'Shell': '#89e051',

  // Infra & tools (brand colours)
  'Kubernetes': '#326ce5',
  'Terraform': '#7b42bc',
  'Azure': '#0078d4',
  'AWS': '#ff9900',
  'GCP': '#4285f4',
  'Temporal': '#e34c26',
  'Kafka': '#231f20',
  'React': '#58C4DC',
  'WebAssembly': '#624de4',
  '.NET': '#512bd4',
  'jQuery': '#0769ad',
  'MySQL': '#00758f',
  'PostgreSQL': '#336791',
  'Electron': '#2b2e3a',
  'Android': '#3ddc84',

  // Non-tech
  'Agentic AI': '#8b2000',
  'Hackathon Winner': '#b8860b',
  'High School': '#6b705c',
};

export const darkTextTags = new Set([
  'Shell', 'JavaScript', 'Android', 'Kotlin', 'Rust', 'React', 'AWS',
]);
