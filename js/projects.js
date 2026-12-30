/* EDIT THIS FILE to change contact details, skills and projects. */

// Leave a value empty ('') and it stays hidden on the public site.
const PROFILE = {
  photo: '',      // 'assets/images/profile.jpg' once you have added it
  email: '',      // e.g. 'you@example.com'
  whatsapp: '',   // digits only with country code, e.g. '2348012345678'
  linkedin: '',   // full https:// address
  github: '',     // full https:// address
  location: 'Nigeria'
};

// Remove anything you cannot demonstrate in an interview.
const SKILLS = [
  { title: 'Frontend', icon: 'code', items: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design', 'UI/UX Implementation'] },
  { title: 'Backend', icon: 'server', items: ['Node.js', 'Express.js', 'REST API Integration', 'Authentication', 'Server-side Development'] },
  { title: 'Database', icon: 'database', items: ['MySQL', 'PostgreSQL', 'Supabase'] },
  { title: 'Tools', icon: 'tool', items: ['Git', 'GitHub', 'Visual Studio Code', 'WordPress', 'Vercel', 'Netlify', 'Figma'] },
  { title: 'Cybersecurity interests', icon: 'shield', items: ['Network Security', 'Web Application Security', 'Ethical Hacking', 'Vulnerability Assessment', 'Secure Coding'] }
];

// Add, remove or edit projects here. Empty links show no button.
const PROJECTS = [
  {
    title: 'E-commerce Website',
    category: 'E-commerce',
    description: 'An online store project. Replace this with what you built and who it is for.',
    technologies: [],   // e.g. ['HTML5', 'CSS3', 'JavaScript']
    features: [],       // e.g. ['Product search', 'Shopping cart']
    image: '',          // e.g. 'assets/images/projects/shop.jpg'
    live: '',
    github: ''
  },
  {
    title: 'Saadaj Kitchen Restaurant Website',
    category: 'Business',
    description: 'A website for Saadaj Kitchen restaurant. Replace this with your role and what the site does.',
    technologies: [],
    features: [],
    image: '',
    live: '',
    github: ''
  },
  {
    title: 'Personal Portfolio Website',
    category: 'Portfolio',
    description: 'This site: a responsive one-page portfolio with project filtering and document previews.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    features: ['Responsive layout', 'Light and dark themes', 'Project filtering', 'Form validation'],
    image: '',
    live: '',
    github: ''
  }
];
