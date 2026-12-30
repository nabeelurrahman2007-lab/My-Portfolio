import { PortfolioData } from '../types/portfolio';

export const DEFAULT_PORTFOLIO: PortfolioData = {
  theme: 'emerald',
  profile: {
    name: 'Nabeel-ur-Rahman',
    role: 'BS Software Engineering Student · Karachi, Pakistan',
    heroTitle: 'My Vision, My Future.',
    heroLead:
      'Building a strong foundation in software engineering and classical Islamic scholarship — driven by sincerity, steady discipline, and a commitment to solving meaningful problems for Pakistan.',
    location: 'Karachi, Pakistan',
    studentId: '66366',
    currentCourse: 'AICT',
    instructor: 'Miss Maleeha Shah',
    email: 'nabeelurrahman2007@gmail.com',
    github: '',
    linkedin: '',
    portraitUrl: '',
    ctaLabel: 'Explore Education',
  },
  vision: {
    quote: 'Small steps today, big dreams tomorrow.',
    ambitionsHeading: 'My Career, My Ambitions',
    ambitionsBody:
      'I strive to grow into a mature, principled individual — upholding and defending Islam with wisdom and character wherever I go. Inshallah, I aim to become a software engineer who is sincere in his craft and dedicates his knowledge to solving the complex challenges facing our beloved country, Pakistan.',
    firstStepHeading: 'My First Step for This Goal',
    firstStepIntro:
      'A meaningful ambition demands concrete preparation. Alhamdulillah, I began building that foundation through disciplined academic study alongside sacred knowledge across three respected institutions in Karachi.',
    closingDua: 'May Allah accept all my duas. (Ameen)',
  },
  education: [
    {
      id: 'kiet',
      institution: 'The KIET University',
      program: 'BS Software Engineering (BS-SE)',
      location: 'Karachi, Pakistan',
      period: 'Current',
      status: 'Undergraduate Student · ID 66366',
      website: 'https://kiet.edu.pk/',
      logo: '/assets/images/kiet-university.png',
      summary:
        'Pursuing core computer science and software engineering coursework, including AICT under the guidance of Miss Maleeha Shah.',
      details:
        'At Karachi Institute of Economics & Technology (KIET), I am developing practical skills in programming, web foundations, structured problem solving, and ethical engineering practice as part of my BS-SE degree.',
    },
    {
      id: 'hikmah',
      institution: 'Al Hikmah Institute',
      program: 'Darse-Nizami',
      location: 'Karachi, Pakistan',
      period: 'Ongoing',
      status: 'Concurrent Studies',
      website: 'https://hikmahinstitute.org.pk/',
      logo: '/assets/images/hikmah-institute.png',
      summary:
        'Undertaking classical Islamic scholarship alongside my university degree to ground technical ambition in sound moral clarity.',
      details:
        'Studying Darse-Nizami at Al Hikmah Institute provides a lifelong framework of discipline, Arabic literacy, reflection, and principled service to society — shaping both who I am and how I build technology.',
    },
    {
      id: 'fazaia',
      institution: 'Fazaia Degree College, Faisal Base',
      program: 'Intermediate Education',
      location: 'Karachi, Pakistan',
      period: 'Completed',
      status: 'Alumni',
      website: 'https://www.fcms.edu.pk/branches/fazaia-degree-college-faisal',
      logo: '/assets/images/fazaia-college.png',
      summary:
        'Completed Intermediate studies with a focus on academic discipline, analytical reasoning, and foundational sciences.',
      details:
        'Fazaia Degree College at Faisal Base laid the academic habits, resilience, and respect for excellence that prepared me for university-level software engineering studies.',
    },
  ],
  milestones: [
    {
      id: 'aict-portfolio',
      title: 'Personal Vision & Web Portfolio',
      category: 'Coursework',
      period: 'AICT · Miss Maleeha Shah',
      summary:
        'Evolved my foundational HTML and CSS vision statement into an interactive, editable personal portfolio.',
      details:
        'Created originally as an AICT assignment presenting my goals, motto, educational institutions, and closing prayer. Reimagined here with clean typography, accessible contrast, and a built-in browser editor so I can keep it updated as my journey grows.',
      link: '',
    },
    {
      id: 'bs-se-journey',
      title: 'Foundations in Software Engineering',
      category: 'Project',
      period: 'KIET University',
      summary:
        'Strengthening core skills in HTML, CSS, structured logic, and modern web application development.',
      details:
        'Documenting labs, semester assignments, and future engineering projects here as I progress through the BS Software Engineering program (ID 66366).',
      link: 'https://kiet.edu.pk/',
    },
    {
      id: 'darse-nizami-path',
      title: 'Balanced Sacred & Technical Study',
      category: 'Scholarship',
      period: 'Al Hikmah Institute',
      summary:
        'Balancing structured Darse-Nizami coursework with a full-time undergraduate engineering schedule.',
      details:
        'A long-term commitment to integrating Islamic ethics and classical scholarship with modern problem solving and community service.',
      link: 'https://hikmahinstitute.org.pk/',
    },
    {
      id: 'pakistan-impact',
      title: 'Engineering Solutions for Pakistan',
      category: 'Goal',
      period: 'Long-Term Vision',
      summary:
        'Building reliable, sincere software that addresses real educational, civic, and everyday challenges in Pakistan.',
      details:
        'My guiding horizon beyond graduation: contributing honest, high-quality engineering work that benefits communities across Pakistan while upholding the highest ethical standards.',
      link: '',
    },
  ],
  principles: [
    {
      id: 'sincerity',
      title: '01. Sincerity in Craft',
      description:
        'Approaching every assignment, line of code, and responsibility with honesty, patience, and attention to detail.',
    },
    {
      id: 'purpose',
      title: '02. Knowledge With Character',
      description:
        'Pairing modern software engineering with timeless moral grounding so technical skill always serves the common good.',
    },
    {
      id: 'service',
      title: '03. Practical Service to Pakistan',
      description:
        'Turning steady daily learning into practical tools and solutions for the challenges facing our communities.',
    },
  ],
  skills: [
    'HTML & Semantic Markup',
    'CSS & Responsive Layout',
    'Information & Communication Tech',
    'Analytical Problem Solving',
    'Academic Writing & Research',
    'Classical Islamic Studies',
  ],
  updatedAt: new Date().toISOString(),
};
