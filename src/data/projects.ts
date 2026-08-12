export interface Project {
  id: string;
  title: string;
  period: string;
  tagline: string;
  description: string;
  problem: string;
  approach: string;
  stack: string[];
  features: string[];
  link?: string;
  featured: boolean;
  category: 'fullstack' | 'ai' | 'systems';
  architecture?: { from: string; to: string }[];
}

const projects: Project[] = [
  {
    id: 'foodhub',
    title: 'FoodHub',
    period: 'Mar 2026',
    tagline: 'Multi-Restaurant Food Ordering Marketplace',
    description:
      'A full-stack multi-restaurant food ordering platform with three distinct role-based portals — Customer, Restaurant Owner, and Admin — each with protected routes and scoped access control.',
    problem: 'Unified marketplace for multiple restaurants with secure, role-aware ordering flows.',
    approach:
      'Built distinct portals for each user role with protected routing. Integrated Razorpay on the server side for verified payment flows, and implemented a full order lifecycle from cart to confirmed delivery.',
    stack: ['ReactJS', 'Flask', 'TailwindCSS', 'PostgreSQL', 'Razorpay'],
    features: [
      'Three role-based portals: Customer, Owner, Admin',
      'Razorpay payment gateway with server-side verification',
      'Full order lifecycle: cart → payment → status tracking',
      'Restaurant owners update order status with server-side validation',
      'Protected routes with scoped access control',
    ],
    link: '#',
    featured: true,
    category: 'fullstack',
    architecture: [
      { from: 'React Frontend', to: 'Flask API' },
      { from: 'Flask API', to: 'PostgreSQL' },
      { from: 'Flask API', to: 'Razorpay' },
    ],
  },
  {
    id: 'footyauction',
    title: 'FootyAuction',
    period: 'Jan – Feb 2026',
    tagline: 'Real-Time Football Squad Drafting Platform',
    description:
      'A real-time multiplayer auction platform where users create or join lobbies, bid live for football players, and assemble squads under budget constraints.',
    problem:
      'Bring the thrill of live football player auctions to the browser — with real-time bidding, squad analytics, and a rich player dataset.',
    approach:
      'Built a live multiplayer lobby system with real-time bidding. Backed by a dataset of ~18,000 players with full filtering by position, name, club, and nation. Squad analytics compute average OVR, market value, and remaining budget.',
    stack: ['ReactJS', 'Flask', 'TailwindCSS', 'PostgreSQL'],
    features: [
      'Real-time multiplayer lobby with live bidding',
      'Dataset of ~18,000 football players',
      'Filter by position, search by name / club / nation',
      'Squad analytics: average OVR, market value, budget',
      'Budget-constrained squad assembly',
    ],
    link: '#',
    featured: true,
    category: 'fullstack',
  },
  {
    id: 'chess-ai',
    title: 'Adaptive Chess AI',
    period: 'Ongoing',
    tagline: 'Viswanathan Anand Style Engine with Dynamic Opponent Profiling',
    description:
      'A full-stack chess application featuring an AI engine that mimics Viswanathan Anand\'s playing style while dynamically adapting to opponent patterns over time.',
    problem: 'Build a chess AI that plays with a recognizable style and learns opponent tendencies.',
    approach:
      'Implemented an AI move generation engine in Flask with opponent profiling stored in SQLite. The React frontend uses a Bootstrap-based chessboard UI and tracks game history.',
    stack: ['React', 'Flask', 'Bootstrap', 'SQLite'],
    features: [
      'AI engine modeled on Anand\'s positional style',
      'Dynamic opponent profiling from game history',
      'SQLite persistence for user profiles and games',
      'React + Bootstrap chessboard UI',
    ],
    link: '#',
    featured: false,
    category: 'ai',
  },
  {
    id: 'vized',
    title: 'VizEd',
    period: 'Aug – Oct 2024',
    tagline: 'AI-Powered Learning Platform for Dyslexic Students',
    description:
      'An online learning platform designed for students with dyslexia, enabling interactive learning of symbols and alphabets through real-time hand gesture detection.',
    problem:
      'Students with dyslexia struggle with traditional text-based interfaces. VizEd replaces text input with gesture-based learning.',
    approach:
      'Implemented gesture recognition using deep learning and OpenCV, enabling students to practice writing and recognition purely through hand movements — no keyboard required.',
    stack: ['ReactJS', 'Flask', 'OpenCV', 'TensorFlow'],
    features: [
      'Real-time hand gesture detection via webcam',
      'Deep learning model for gesture classification',
      'Interactive alphabet and symbol recognition',
      'Dyslexia-focused UX design',
      'No keyboard input required',
    ],
    link: '#',
    featured: false,
    category: 'ai',
    architecture: [
      { from: 'Webcam Input', to: 'OpenCV Processing' },
      { from: 'OpenCV Processing', to: 'TensorFlow Model' },
      { from: 'TensorFlow Model', to: 'React UI Feedback' },
    ],
  },
];

export default projects;
