export const PROFILE = {
  name: 'Youssef Khchira',
  first: 'YOUSSEF',
  last: 'KHCHIRA',
  roles: ['Software Developer Student', 'Spring Boot Developer', 'Java Developer', 'Angular Developer'],
  email: 'youssef.khchira@gmail.com',
  github: 'https://github.com/youssefkhchira',
  linkedin: 'https://www.linkedin.com/in/youssef-khchira-93222a436',
  about:
    'I am a software development student who loves building complete web applications, from a solid Java and Spring Boot backend to a fast, clean Angular frontend. I enjoy turning ideas into working products and learning something new with every project.',
};

export interface Skill {
  name: string;
  tag: string;
  text: string;
}

export const SKILLS: Skill[] = [
  { name: 'JAVA', tag: 'Language', text: 'Object-oriented programming, collections, streams and clean code.' },
  { name: 'SPRING BOOT', tag: 'Backend', text: 'REST APIs, dependency injection, data persistence and security.' },
  { name: 'ANGULAR', tag: 'Frontend', text: 'Components, signals, routing, services and responsive interfaces.' },
  { name: 'SPRING SECURITY', tag: 'Security', text: 'Authentication, authorization and secure coding practices.' },
];

export interface Project {
  number: string;
  title: string;
  text: string;
  stack: string[];
}

// Replace these with your real projects.
export const PROJECTS: Project[] = [
  {
    number: '01',
    title: 'FULL STACK APPs',
    text: 'REST APIs built with Spring Boot, consumed by an Angular single page application.',
    stack: ['Spring Boot', 'Java', 'Angular'],
  },
  {
    number: '02',
    title: 'REACTIVE INTERFACEs',
    text: 'A live dashboard that streams and transforms data with RxJS operators.',
    stack: ['Angular', 'RxJS'],
  },
  {
    number: '03',
    title: 'FINANCIAL PLATFORMs',
    text: 'A financial platform that allows users to manage their accounts, transactions and investments.',
    stack: ['Java', 'Spring Boot', 'Angular', 'PostgreSQL'],
  },
];
