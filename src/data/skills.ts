export interface SkillCategory {
  id: string;
  label: string;
  icon: string;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    label: 'Languages',
    icon: 'code',
    skills: ['Python', 'Java', 'C', 'C++', 'R', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'ai-ml',
    label: 'AI / Machine Learning',
    icon: 'brain',
    skills: ['TensorFlow', 'PyTorch', 'Computer Vision', 'OpenCV', 'LangChain', 'OpenAI APIs', 'Deep Learning'],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    icon: 'layout',
    skills: ['ReactJS', 'TailwindCSS', 'Bootstrap', 'HTML', 'CSS'],
  },
  {
    id: 'backend',
    label: 'Backend',
    icon: 'server',
    skills: ['Flask', 'System Design', 'REST APIs', 'ROS'],
  },
  {
    id: 'databases',
    label: 'Databases',
    icon: 'database',
    skills: ['PostgreSQL', 'SQLite', 'SQL'],
  },
  {
    id: 'tools',
    label: 'Tools & Platforms',
    icon: 'wrench',
    skills: ['Git', 'GitHub', 'Gazebo', 'Razorpay', 'Pygame'],
  },
];

export default skillCategories;
