
const repository =
  'https://github.com/julpontanares-byte/projects-portfolio'

export const categories = [
  'All Projects',
  'Computer Vision',
  'Application Development',
  'Research',
]

export const projects = [
  {
    id: 'buzzbee',
    title: 'BuzzBee',
    subtitle: 'Vision-Based Autonomous Delivery Robot',
    category: 'Computer Vision',
    type: 'Team Project',
    role: 'Team Member',
    description:
      'An autonomous 4WD delivery robot that uses real-time indoor sign recognition to navigate delivery destinations, avoid obstacles, and respond to restricted areas.',
    technologies: [
      'Python',
      'YOLOv8',
      'PyTorch',
      'OpenCV',
      'ESP32',
    ],
    highlights: [
      'Real-time detection of five indoor sign classes',
      'Autonomous delivery and navigation logic',
      'Camera-based obstacle avoidance',
      'ESP32 motor control integration',
    ],
    image: 'images/projects/buzzbee.jpg',
    icon: 'robot',
    github: `${repository}/tree/main/BuzzBee`,
    demo: null,
    featured: true,
  },

  {
    id: 'campuskubo',
    title: 'campusKubo',
    subtitle: 'Boarding and Bedspace Finder for Students',
    category: 'Application Development',
    type: 'Team Project',
    role: 'Front-End Co-Developer',
    description:
      'A localized application that helps students discover boarding houses and bedspaces through property listings, advanced filters, reservations, and role-based portals.',
    technologies: [
      'Python',
      'Flet',
      'SQLite',
      'Argon2',
    ],
    highlights: [
      'Responsive property browsing interface',
      'Advanced property filtering',
      'Tenant, Manager, and Admin portals',
      'Front-end and database integration',
    ],
    image: 'images/projects/campuskubo.png',
    icon: 'house',
    github: `${repository}/tree/main/campusKubo`,
    demo: null,
    featured: true,
  },

  {
    id: 'focusbreaker',
    title: 'FocusBreaker',
    subtitle: 'Productivity Timer Application',
    category: 'Application Development',
    type: 'Team Project',
    role: 'Team Member',
    description:
      'A customizable productivity application inspired by the Pomodoro technique, featuring automated breaks, work modes, session tracking, and productivity analytics.',
    technologies: [
      'Python',
      'PySide6',
      'Flet',
      'SQLite',
    ],
    highlights: [
      'Normal, Strict, and Focused work modes',
      'Automated break scheduling',
      'Productivity analytics and streak tracking',
      'Customizable application settings',
    ],
    image: 'images/projects/focusbreaker.jpg',
    icon: 'timer',
    github: `${repository}/tree/main/focusBreakerv2`,
    demo: null,
    featured: true,
  },

  {
    id: 'concept-map',
    title: 'Automated Concept Map Generation',
    subtitle: 'BSCS Research Paper Navigation System',
    category: 'Research',
    type: 'Undergraduate Thesis',
    role: 'Co-Developer',
    description:
      'A research system designed to extract concepts and semantic relationships from undergraduate Computer Science research papers using natural language processing and graph algorithms.',
    technologies: [
      'NLP',
      'Graph Algorithms',
      'Knowledge Graph',
    ],
    highlights: [
      'Automated document processing',
      'Concept and relationship extraction',
      'Research paper navigation',
      'Concept map generation',
    ],
    image: 'images/projects/concept-map.png',
    icon: 'network',
    github: null,
    demo: null,
    featured: true,
  },

  
  {
    id: 'cv-labs',
    title: 'Computer Vision Laboratories',
    subtitle: 'Google Colab Notebook Collection',
    category: 'Computer Vision',
    type: 'Individual Laboratory Activities',
    role: 'Student Developer',
    description:
      'A collection of hands-on computer vision laboratory activities implemented in Google Colab, demonstrating practical knowledge of image processing, computer vision techniques, and Python programming.',
    technologies: [
      'Python',
      'Google Colab',
      'Jupyter Notebook',
      'Computer Vision',
    ],
    highlights: [
      'Notebook-based computer vision experiments',
      'Image processing and analysis',
      'Practical implementation of computer vision concepts',
      'Laboratory documentation and result interpretation',
    ],
    image: null,
    icon: 'scan',
    github: `${repository}/tree/main/cv-labs`,
    demo: null,
    featured: false,
  },
]
