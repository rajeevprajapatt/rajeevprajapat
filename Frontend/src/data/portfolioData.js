import { faJava, faJs, faNodeJs, } from '@fortawesome/free-brands-svg-icons';
import 'devicon/devicon.min.css';

export const personalInfo = {
  name: "Rajeev Prajapat",
  initials: "RP",
  role: "Full Stack Developer",
  description: "I am a passionate full stack developer with expertise in React, Node.js, and MongoDB. I enjoy creating dynamic and responsive web applications that provide seamless user experiences. With a strong foundation in both frontend and backend development, I am dedicated to delivering high-quality code and innovative solutions.",
  email: "rajeevprajapat06@gmail.com",
  phone: "+91 1234567890",
  location: "Jaipur, Rajasthan, India",
  available: true,
  bio: [
    "I'm a passionate MERN stack developer based in Jaipur, India, with a knack for building fast, beautiful, and user-friendly web applications. I love turning complex ideas into clean, functional products.",
    "Currently pursuing my B.Tech in Computer Science, I've built multiple full-stack projects ranging from AI-powered chat applications to real-time collaboration tools. I'm proficient in DSA with 450+ LeetCode problems solved.",
  ],
  goal: "To join a forward-thinking tech company where I can contribute to impactful products, grow as a full-stack engineer, and eventually lead engineering teams building products at scale.",
  socials: {
    linkedin: "https://www.linkedin.com/in/rajeev-prajapat-123456789/",
    github: "https://github.com/rajeevprajapatt",
    leetcode: "https://leetcode.com/rajeevprajapat/",
    gfg: "https://auth.geeksforgeeks.org/user/rajeevprajapat",
    email: "mailto:rajeevprajapat06@gmail.com",
    instagram: "https://www.instagram.com/rajeevprajapat/"
  },
  resume: "https://drive.google.com/file/d/1a2b3c4d5e6f7g8h9i0j/view?usp=sharing"
}

export const typingRoles = [
  'Full Stack Developer',
  'Problem Solver',
  'MERN Stack Developer',
  //   'React Developer',
  'Node.js Developer',
  'AI Learner'
  //   'Open Source Contributor',
]

export const aboutTags = [
  'MERN Stack',
  'DSA Enthusiast',
  //   '🎨 UI/UX Focused',
  'AI Integration',
  'AI Learner'
  //   '📦 Open Source', 
  //   '☁️ Cloud Learner',
]

export const education = [
  {
    degree: 'B.Tech — Computer Science & Engineering',
    school: 'Rajasthan Technical University',
    period: '2024 – 2027',
    score: 'CGPA: 8.77 / 10',
    icon: '🎓',
  },
  {
    degree: 'Diploma — Computer Science & Engineering',
    school: 'Government RCK Polytechnic College, Jaipur',
    period: '2021 – 2024',
    score: '8.7',
    icon: '🏫',
  },
]

export const skillCategories = [
  {
    cat: 'Languages',
    icon: '💡',
    color: 'rgba(124,58,237,.15)',
    border: 'rgba(124,58,237,.3)',
    skills: [
      { name: 'C++', icon: 'devicon-cplusplus-plain colored' },
      { name: 'Java', icon: 'devicon-java-plain colored' },
      { name: 'JavaScript', icon: 'devicon-javascript-plain colored' },
      { name: 'Python', icon: 'devicon-python-plain colored' },
    ],
  },
  {
    cat: 'Frontend',
    icon: '🎨',
    color: 'rgba(37,99,235,.15)',
    border: 'rgba(37,99,235,.3)',
    skills: [
      { name: 'React.js', icon: 'devicon-react-plain colored' },
      { name: 'Tailwind CSS', icon: 'devicon-tailwindcss-plain colored' },
      { name: 'JavaScript', icon: 'devicon-javascript-plain colored' },
      { name: 'HTML5', icon: 'devicon-html5-plain colored' },
      { name: 'CSS3', icon: 'devicon-css-plain colored' },
      // { name: 'Redux', icon: 'devicon-cplusplus-plain colored' },
    ],
  },
  {
    cat: 'Backend',
    icon: '⚙️',
    color: 'rgba(6,182,212,.15)',
    border: 'rgba(6,182,212,.3)',
    skills: [
      { name: 'Node.js', icon: 'devicon-nodejs-plain colored' },
      { name: 'Express.js', icon: 'devicon-express-original colored' },
      { name: 'REST API', icon: 'fa-solid fa-plug colored' },
      { name: 'Socket.io', icon: 'devicon-socketio-plain colored' },
    ],
  },
  {
    cat: 'Database',
    icon: '🗄️',
    color: 'rgba(16,185,129,.12)',
    border: 'rgba(16,185,129,.3)',
    skills: [
      { name: 'MongoDB', icon: 'devicon-mongodb-plain colored' },
      { name: 'MySQL', icon: 'devicon-mysql-plain colored' },
      // { name: 'Mongoose', icon: 'devicon-cplusplus-plain colored' },
    ],
  },
  {
    cat: 'Tools & DevOps',
    icon: '🛠️',
    color: 'rgba(245,158,11,.12)',
    border: 'rgba(245,158,11,.3)',
    skills: [
      { name: 'Git', icon: 'devicon-git-plain colored' },
      { name: 'GitHub', icon: 'devicon-github-plain colored' },
      { name: 'VS Code', icon: 'devicon-vscode-plain colored' },
      { name: 'Postman', icon: 'devicon-postman-plain colored' },
      { name: 'API', icon: 'devicons devicons-google-gemini colored' },
      { name: 'REST API', icon: 'devicon-cplusplus-plain colored' },
    ],
  },
  {
    cat: 'Currently Learning',
    icon: '📚',
    color: 'rgba(239,68,68,.1)',
    border: 'rgba(239,68,68,.3)',
    skills: [
      // { name: 'Docker', icon: 'devicon-cplusplus-plain colored' },
      // { name: 'AWS', icon: 'devicon-cplusplus-plain colored' },
      { name: 'Redis', icon: 'devicon-redis-plain colored' },
      { name: 'LangChain', icon: 'devicons devicons-langchain colored' },
      { name: 'LLM', icon: 'fa-solid fa-brain colored' },
      { name: 'Artificial Intelligence', icon: 'fa-solid fa-wand-magic-sparkles colored' },
    ],
  },
]

export const projects = [
  {
    id: 1,
    title: 'AI Chat Application',
    emoji: '🤖',
    gradient: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(37,99,235,0.12))',
    desc: 'A full-stack intelligent chat app powered by Google Gemini API. Features real-time messaging, conversation history, markdown rendering, and context-aware AI responses with a beautiful dark UI.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Gemini API', 'Tailwind'],
    demo: 'https://ai-chat.aryan.dev',
    github: 'https://github.com/aryan-sharma/ai-chat-app',
    featured: true,
  },
  {
    id: 2,
    title: 'Group Chat App',
    emoji: '💬',
    gradient: 'linear-gradient(135deg, rgba(6,182,212,0.15), rgba(37,99,235,0.12))',
    desc: 'Real-time group chat with Socket.io. Supports multiple rooms, private messaging, file sharing, online status indicators, typing indicators, and push notifications.',
    stack: ['Socket.io', 'React', 'Node.js', 'Express', 'MongoDB'],
    demo: 'https://groupchat.aryan.dev',
    github: 'https://github.com/aryan-sharma/group-chat-app',
    featured: false,
  },
  {
    id: 3,
    title: 'Developer Portfolio',
    emoji: '🎨',
    gradient: 'linear-gradient(135deg, rgba(124,58,237,0.12), rgba(6,182,212,0.12))',
    desc: 'This very portfolio — a modern, animated developer portfolio with dark/light mode, glassmorphism UI, smooth scroll animations, typing effect, and a custom cursor.',
    stack: ['React', 'Tailwind CSS', 'Framer Motion'],
    demo: 'https://aryan.dev',
    github: 'https://github.com/aryan-sharma/portfolio',
    featured: false,
  },
  {
    id: 4,
    title: 'Task Management App',
    emoji: '✅',
    gradient: 'linear-gradient(135deg, rgba(16,185,129,0.15), rgba(6,182,212,0.12))',
    desc: 'A Trello-inspired task manager with drag-and-drop boards, priority labels, deadlines, team collaboration, and a progress tracking dashboard.',
    stack: ['React', 'Node.js', 'MongoDB', 'Express', 'DnD Kit'],
    demo: 'https://tasks.aryan.dev',
    github: 'https://github.com/aryan-sharma/task-manager',
    featured: false,
  },
]