export interface PersonalInfo {
  name: string;
  phone: string;
  email: string;
  linkedin: string;
  github: string;
}

export interface Education {
  institution: string;
  location: string;
  degree: string;
  startDate: string;
  endDate: string;
}

export interface Experience {
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  isInternship: boolean;
  bullets: string[];
}

export interface Project {
  name: string;
  technologies: string;
  date: string;
  bullets: string[];
}

export interface TechnicalSkills {
  languages: string;
  frameworks: string;
  tools: string;
}

export interface CvData {
  personalInfo: PersonalInfo;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skills: TechnicalSkills;
}

export const DEFAULT_CV_DATA: CvData = {
  personalInfo: {
    name: 'Your Name',
    phone: '+1 000 000 0000',
    email: 'email@example.com',
    linkedin: 'linkedin.com/in/yourprofile',
    github: '',
  },
  education: [
    {
      institution: 'University Name',
      location: 'City, Country',
      degree: 'Bachelor of Science in Computer Science',
      startDate: 'August 2020',
      endDate: 'May 2024',
    },
  ],
  experience: [
    {
      title: 'Software Developer',
      company: 'Company Name',
      location: 'City, Country',
      startDate: 'Jan 2024',
      endDate: 'Present',
      isInternship: false,
      bullets: ['Describe your main responsibility or achievement here.'],
    },
  ],
  projects: [
    {
      name: 'Project Name',
      technologies: 'Angular, TypeScript, Node.js',
      date: 'March 2024',
      bullets: ['Brief description of what the project does and your role.'],
    },
  ],
  skills: {
    languages: 'TypeScript, JavaScript, Python, C#',
    frameworks: 'Angular, Node.js, .NET, Express',
    tools: 'Git, VSCode, Docker',
  },
};
