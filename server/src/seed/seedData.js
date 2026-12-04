import bcrypt from 'bcryptjs'

export const DEMO_LEARNER = {
  name: 'Demo Learner',
  email: 'learner@demo.com',
  password: 'Learn123!',
  role: 'learner',
  interests: ['Web Development', 'Artificial Intelligence', 'Data Science'],
  currentSkills: ['HTML', 'CSS', 'JavaScript'],
  targetSkills: ['React.js', 'Node.js', 'Python', 'Machine Learning'],
  learningLevel: 'beginner',
  learningGoal: 'Become a full-stack developer and learn AI fundamentals',
}

export const DEMO_INSTRUCTOR = {
  name: 'Demo Instructor',
  email: 'instructor@demo.com',
  password: 'Teach123!',
  role: 'instructor',
}

export const COURSES = [
  {
    title: 'Complete Web Development Bootcamp',
    slug: 'complete-web-development-bootcamp',
    shortDescription: 'Master HTML, CSS, JavaScript and modern web development.',
    description:
      'A comprehensive course covering HTML5, CSS3, JavaScript, responsive design, and modern frontend tooling. Build real projects from scratch.',
    category: 'Web Development',
    tags: ['HTML', 'CSS', 'JavaScript', 'Responsive', 'Frontend'],
    skillsTaught: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
    prerequisites: 'Basic computer literacy',
    level: 'beginner',
    duration: 40,
    thumbnailUrl: 'https://via.placeholder.com/800x450/4f46e5/ffffff?text=Web+Development',
    status: 'published',
    modules: [
      {
        title: 'HTML Fundamentals',
        description: 'Learn the structure of web pages.',
        order: 1,
        lessons: [
          {
            title: 'Introduction to HTML',
            description: 'Learn HTML tags and document structure.',
            videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
            duration: 300,
            resources: [{ label: 'HTML Cheat Sheet', url: '#' }],
            order: 1,
          },
          {
            title: 'Forms and Inputs',
            description: 'Build web forms with validation.',
            videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
            duration: 420,
            resources: [],
            order: 2,
          },
        ],
      },
      {
        title: 'CSS Styling',
        description: 'Style web pages with CSS.',
        order: 2,
        lessons: [
          {
            title: 'CSS Selectors and Box Model',
            description: 'Understand selectors and layout.',
            videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
            duration: 360,
            resources: [],
            order: 1,
          },
        ],
      },
    ],
  },
  {
    title: 'React.js from Scratch',
    slug: 'react-js-from-scratch',
    shortDescription: 'Build modern user interfaces with React.',
    description:
      'Learn React fundamentals including components, hooks, state management, and routing. Build interactive web applications.',
    category: 'Web Development',
    tags: ['React', 'JavaScript', 'Frontend', 'Hooks'],
    skillsTaught: ['React.js', 'JavaScript'],
    prerequisites: 'HTML, CSS, JavaScript basics',
    level: 'intermediate',
    duration: 35,
    thumbnailUrl: 'https://via.placeholder.com/800x450/4f46e5/ffffff?text=React.js',
    status: 'published',
    modules: [
      {
        title: 'React Basics',
        description: 'Components, JSX and props.',
        order: 1,
        lessons: [
          {
            title: 'Your First Component',
            description: 'Create and render a React component.',
            videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
            duration: 300,
            resources: [],
            order: 1,
          },
          {
            title: 'State and Hooks',
            description: 'Manage component state with useState.',
            videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
            duration: 480,
            resources: [],
            order: 2,
          },
        ],
      },
    ],
  },
  {
    title: 'Node.js and Express APIs',
    slug: 'node-js-and-express-apis',
    shortDescription: 'Build server-side APIs with Node.js and Express.',
    description:
      'Learn to build RESTful APIs, connect databases, handle authentication, and deploy Node.js applications.',
    category: 'Web Development',
    tags: ['Node.js', 'Express', 'Backend', 'API'],
    skillsTaught: ['Node.js', 'Express.js'],
    prerequisites: 'JavaScript fundamentals',
    level: 'intermediate',
    duration: 30,
    thumbnailUrl: 'https://via.placeholder.com/800x450/4f46e5/ffffff?text=Node.js',
    status: 'published',
    modules: [
      {
        title: 'Node.js Basics',
        description: 'Event loop, modules, and file system.',
        order: 1,
        lessons: [
          {
            title: 'Introduction to Node.js',
            description: 'Run JavaScript outside the browser.',
            videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
            duration: 300,
            resources: [],
            order: 1,
          },
        ],
      },
    ],
  },
  {
    title: 'Python for Data Science',
    slug: 'python-for-data-science',
    shortDescription: 'Analyze data with Python, Pandas and NumPy.',
    description:
      'A hands-on introduction to data science using Python. Covers data cleaning, visualization, and statistical analysis.',
    category: 'Data Science',
    tags: ['Python', 'Pandas', 'Data Analysis', 'NumPy'],
    skillsTaught: ['Python', 'Data Analytics'],
    prerequisites: 'Basic programming knowledge',
    level: 'beginner',
    duration: 45,
    thumbnailUrl: 'https://via.placeholder.com/800x450/4f46e5/ffffff?text=Data+Science',
    status: 'published',
    modules: [
      {
        title: 'Python Basics',
        description: 'Python syntax and data structures.',
        order: 1,
        lessons: [
          {
            title: 'Python Fundamentals',
            description: 'Variables, types, and control flow.',
            videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
            duration: 360,
            resources: [],
            order: 1,
          },
        ],
      },
    ],
  },
  {
    title: 'Machine Learning Essentials',
    slug: 'machine-learning-essentials',
    shortDescription: 'Introduction to machine learning with Python.',
    description:
      'Learn supervised and unsupervised learning, regression, classification, and model evaluation using scikit-learn.',
    category: 'Artificial Intelligence',
    tags: ['Machine Learning', 'Python', 'AI', 'scikit-learn'],
    skillsTaught: ['Machine Learning', 'Python'],
    prerequisites: 'Python basics, math fundamentals',
    level: 'intermediate',
    duration: 50,
    thumbnailUrl: 'https://via.placeholder.com/800x450/4f46e5/ffffff?text=Machine+Learning',
    status: 'published',
    modules: [
      {
        title: 'ML Foundations',
        description: 'Core ML concepts and workflow.',
        order: 1,
        lessons: [
          {
            title: 'What is Machine Learning',
            description: 'Supervised vs unsupervised learning.',
            videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
            duration: 300,
            resources: [],
            order: 1,
          },
        ],
      },
    ],
  },
  {
    title: 'Cybersecurity Fundamentals',
    slug: 'cybersecurity-fundamentals',
    shortDescription: 'Protect systems and networks from threats.',
    description:
      'Learn core cybersecurity concepts including network security, encryption, threat modeling, and incident response.',
    category: 'Cybersecurity',
    tags: ['Cybersecurity', 'Network Security', 'Encryption'],
    skillsTaught: ['Cybersecurity'],
    prerequisites: 'Basic computer and network knowledge',
    level: 'beginner',
    duration: 40,
    thumbnailUrl: 'https://via.placeholder.com/800x450/4f46e5/ffffff?text=Cybersecurity',
    status: 'published',
    modules: [
      {
        title: 'Security Basics',
        description: 'CIA triad and threat landscape.',
        order: 1,
        lessons: [
          {
            title: 'Introduction to Cybersecurity',
            description: 'Core security principles.',
            videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
            duration: 300,
            resources: [],
            order: 1,
          },
        ],
      },
    ],
  },
  {
    title: 'Advanced React Patterns',
    slug: 'advanced-react-patterns',
    shortDescription: 'Master advanced React component patterns.',
    description:
      'Learn higher-order components, render props, custom hooks, and compound components for scalable React apps.',
    category: 'Web Development',
    tags: ['React', 'Advanced', 'Patterns', 'Frontend'],
    skillsTaught: ['React.js'],
    prerequisites: 'React fundamentals',
    level: 'advanced',
    duration: 25,
    thumbnailUrl: 'https://via.placeholder.com/800x450/4f46e5/ffffff?text=Advanced+React',
    status: 'published',
    modules: [
      {
        title: 'Patterns',
        description: 'Advanced component composition.',
        order: 1,
        lessons: [
          {
            title: 'Custom Hooks',
            description: 'Extract reusable logic.',
            videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
            duration: 300,
            resources: [],
            order: 1,
          },
        ],
      },
    ],
  },
  {
    title: 'Data Visualization with D3.js',
    slug: 'data-visualization-with-d3',
    shortDescription: 'Create interactive data visualizations.',
    description:
      'Build interactive charts and dashboards using D3.js. Learn scales, axes, transitions, and responsive visualizations.',
    category: 'Data Science',
    tags: ['D3.js', 'Visualization', 'JavaScript', 'Data'],
    skillsTaught: ['JavaScript', 'Data Analytics'],
    prerequisites: 'JavaScript and HTML/CSS',
    level: 'intermediate',
    duration: 28,
    thumbnailUrl: 'https://via.placeholder.com/800x450/4f46e5/ffffff?text=D3.js',
    status: 'published',
    modules: [
      {
        title: 'D3 Basics',
        description: 'Selections, data binding, and SVG.',
        order: 1,
        lessons: [
          {
            title: 'Your First Chart',
            description: 'Create a simple bar chart.',
            videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
            duration: 300,
            resources: [],
            order: 1,
          },
        ],
      },
    ],
  },
  {
    title: 'Deep Learning with Neural Networks',
    slug: 'deep-learning-neural-networks',
    shortDescription: 'Build neural networks from scratch.',
    description:
      'Learn deep learning fundamentals including perceptrons, backpropagation, CNNs, and RNNs using Python.',
    category: 'Artificial Intelligence',
    tags: ['Deep Learning', 'Neural Networks', 'AI', 'Python'],
    skillsTaught: ['Machine Learning', 'Python'],
    prerequisites: 'Machine Learning Essentials',
    level: 'advanced',
    duration: 55,
    thumbnailUrl: 'https://via.placeholder.com/800x450/4f46e5/ffffff?text=Deep+Learning',
    status: 'published',
    modules: [
      {
        title: 'Neural Networks',
        description: 'Perceptrons and backpropagation.',
        order: 1,
        lessons: [
          {
            title: 'Perceptron',
            description: 'The building block of neural networks.',
            videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
            duration: 300,
            resources: [],
            order: 1,
          },
        ],
      },
    ],
  },
  {
    title: 'Ethical Hacking and Penetration Testing',
    slug: 'ethical-hacking-penetration-testing',
    shortDescription: 'Learn to find and fix security vulnerabilities.',
    description:
      'Hands-on ethical hacking including reconnaissance, scanning, exploitation, and reporting using industry tools.',
    category: 'Cybersecurity',
    tags: ['Ethical Hacking', 'Penetration Testing', 'Security'],
    skillsTaught: ['Cybersecurity'],
    prerequisites: 'Cybersecurity Fundamentals, Linux basics',
    level: 'intermediate',
    duration: 48,
    thumbnailUrl: 'https://via.placeholder.com/800x450/4f46e5/ffffff?text=Ethical+Hacking',
    status: 'published',
    modules: [
      {
        title: 'Reconnaissance',
        description: 'Information gathering techniques.',
        order: 1,
        lessons: [
          {
            title: 'Footprinting',
            description: 'Passive reconnaissance methods.',
            videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
            duration: 300,
            resources: [],
            order: 1,
          },
        ],
      },
    ],
  },
  {
    title: 'Introduction to Cloud Computing',
    slug: 'introduction-to-cloud-computing',
    shortDescription: 'Cloud concepts, AWS and deployment.',
    description:
      'Understand cloud service models, deployment options, and deploy applications to AWS.',
    category: 'Cloud Computing',
    tags: ['Cloud', 'AWS', 'Deployment', 'DevOps'],
    skillsTaught: ['Cloud Computing'],
    prerequisites: 'Basic networking and Linux',
    level: 'beginner',
    duration: 32,
    thumbnailUrl: 'https://via.placeholder.com/800x450/4f46e5/ffffff?text=Cloud+Computing',
    status: 'published',
    modules: [
      {
        title: 'Cloud Fundamentals',
        description: 'IaaS, PaaS, SaaS models.',
        order: 1,
        lessons: [
          {
            title: 'What is Cloud Computing',
            description: 'Cloud service and deployment models.',
            videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
            duration: 300,
            resources: [],
            order: 1,
          },
        ],
      },
    ],
  },
  {
    title: 'UI/UX Design Principles',
    slug: 'ui-ux-design-principles',
    shortDescription: 'Design user-centered interfaces.',
    description:
      'Learn design thinking, wireframing, prototyping, and user research to create intuitive digital products.',
    category: 'UI/UX Design',
    tags: ['UI/UX', 'Design', 'Wireframing', 'Prototyping'],
    skillsTaught: ['UI/UX Design'],
    prerequisites: 'None',
    level: 'beginner',
    duration: 24,
    thumbnailUrl: 'https://via.placeholder.com/800x450/4f46e5/ffffff?text=UI%2FUX+Design',
    status: 'published',
    modules: [
      {
        title: 'Design Basics',
        description: 'Color, typography, and layout.',
        order: 1,
        lessons: [
          {
            title: 'Design Thinking',
            description: 'User-centered design process.',
            videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
            duration: 300,
            resources: [],
            order: 1,
          },
        ],
      },
    ],
  },
  {
    title: 'Java Programming Fundamentals',
    slug: 'java-programming-fundamentals',
    shortDescription: 'Learn Java from the ground up.',
    description:
      'Object-oriented programming with Java. Covers classes, inheritance, interfaces, and exception handling.',
    category: 'Programming',
    tags: ['Java', 'OOP', 'Programming'],
    skillsTaught: ['Java'],
    prerequisites: 'None',
    level: 'beginner',
    duration: 40,
    thumbnailUrl: 'https://via.placeholder.com/800x450/4f46e5/ffffff?text=Java',
    status: 'published',
    modules: [
      {
        title: 'Java Basics',
        description: 'Syntax and OOP concepts.',
        order: 1,
        lessons: [
          {
            title: 'Your First Java Program',
            description: 'Write and run a Java class.',
            videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
            duration: 300,
            resources: [],
            order: 1,
          },
        ],
      },
    ],
  },
  {
    title: 'SQL and Database Design',
    slug: 'sql-and-database-design',
    shortDescription: 'Query and design relational databases.',
    description:
      'Learn SQL querying, normalization, indexing, and database design principles.',
    category: 'Data Science',
    tags: ['SQL', 'Database', 'Data'],
    skillsTaught: ['SQL'],
    prerequisites: 'None',
    level: 'beginner',
    duration: 26,
    thumbnailUrl: 'https://via.placeholder.com/800x450/4f46e5/ffffff?text=SQL',
    status: 'published',
    modules: [
      {
        title: 'SQL Fundamentals',
        description: 'SELECT, WHERE, JOIN, and aggregation.',
        order: 1,
        lessons: [
          {
            title: 'Querying Data',
            description: 'Retrieve data with SELECT.',
            videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
            duration: 300,
            resources: [],
            order: 1,
          },
        ],
      },
    ],
  },
  {
    title: 'Natural Language Processing',
    slug: 'natural-language-processing',
    shortDescription: 'Process text with NLP techniques.',
    description:
      'Tokenization, sentiment analysis, and text classification using Python and NLP libraries.',
    category: 'Artificial Intelligence',
    tags: ['NLP', 'Machine Learning', 'Python', 'AI'],
    skillsTaught: ['Machine Learning', 'Python'],
    prerequisites: 'Machine Learning Essentials',
    level: 'advanced',
    duration: 44,
    thumbnailUrl: 'https://via.placeholder.com/800x450/4f46e5/ffffff?text=NLP',
    status: 'published',
    modules: [
      {
        title: 'NLP Basics',
        description: 'Tokenization and text preprocessing.',
        order: 1,
        lessons: [
          {
            title: 'Text Preprocessing',
            description: 'Clean and tokenize text.',
            videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
            duration: 300,
            resources: [],
            order: 1,
          },
        ],
      },
    ],
  },
]

export const hashPassword = async (password) => bcrypt.hash(password, 12)
