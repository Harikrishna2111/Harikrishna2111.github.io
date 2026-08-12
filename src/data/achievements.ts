export interface Achievement {
  id: string;
  title: string;
  event: string;
  period: string;
  description: string;
  technologies?: string[];
  type: 'hackathon' | 'competition' | 'showcase' | 'certification' | 'position';
}

const achievements: Achievement[] = [
  {
    id: 'sap-hackfest',
    title: '1st Runner Up',
    event: 'SAP Hackfest \'26',
    period: 'Mar 2026',
    description:
      'Built an agentic AI-driven verification governance system for semiconductor RTL design, addressing the $600B+ semiconductor industry\'s challenge of manual, time-consuming SoC verification cycles.',
    technologies: ['Agentic AI', 'RTL Design', 'Semiconductor', 'Governance Systems'],
    type: 'hackathon',
  },
  {
    id: 'industry-academia',
    title: 'Industry Academia Conclave',
    event: 'Industry Academia Conclave',
    period: 'Nov 2025',
    description:
      'Built "Atlas Protocol" — an AI-powered educational RPG game in Pygame where the player interacts with a dynamic AI character powered by OpenAI\'s LLM via LangChain, enabling natural language conversations that evolve with the game\'s narrative.',
    technologies: ['Pygame', 'OpenAI', 'LangChain', 'LLM', 'Game AI'],
    type: 'showcase',
  },
  {
    id: 'vp-coding-club',
    title: 'Vice President',
    event: 'Coding Club',
    period: '2026',
    description: 'Led the Coding Club as Vice President, organizing technical events and fostering a programming culture at PSG Institute of Technology and Applied Research.',
    type: 'position',
  },
  {
    id: 'ai-ds-assoc',
    title: 'Executive Member',
    event: 'AI & DS Department Association',
    period: '2023 – 2026',
    description: 'Served as Executive Member of the Artificial Intelligence and Data Science Department Association.',
    type: 'position',
  },
];

export default achievements;
