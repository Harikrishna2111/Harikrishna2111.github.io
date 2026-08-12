export interface Experience {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: 'internship' | 'role' | 'research';
  responsibilities: string[];
  technologies: string[];
}

const experiences: Experience[] = [
  {
    id: 'goldman-sachs',
    role: 'Summer Intern',
    organization: 'Goldman Sachs',
    period: 'May – July 2026',
    type: 'internship',
    responsibilities: [
      'Developed and deployed AI solutions in production, contributing to real-world business applications',
      'Built AI-powered data processing and visualization pipelines, transforming raw data into actionable insights through interactive dashboards and charts',
      'Collaborated with engineering teams to deliver scalable, production-ready AI solutions',
    ],
    technologies: ['AI/ML', 'Data Pipelines', 'Visualization', 'Production Systems'],
  },
  {
    id: 'orangy-design',
    role: 'Intern',
    organization: 'Orangy Design',
    period: 'Dec 2025 – Present',
    type: 'internship',
    responsibilities: [
      'Contributing to design and product work at Orangy Design',
    ],
    technologies: [],
  },
  {
    id: 'psg-aurora',
    role: 'Senior Autonomous Navigation Developer',
    organization: 'PSG Team Aurora',
    period: 'Sep 2024 – Present',
    type: 'role',
    responsibilities: [
      'Built and tested computer vision models for object detection, enabling the rover to identify terrain features, obstacles, and mission-critical targets in simulated Martian environments',
      'Designed and validated rover navigation systems in ROS and Gazebo simulation environments, reducing hardware testing risk and accelerating development iteration cycles',
    ],
    technologies: ['Computer Vision', 'ROS', 'Gazebo', 'Object Detection', 'Simulation'],
  },
];

export default experiences;
