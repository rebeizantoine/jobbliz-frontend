export interface SocialLink {
  platform: 'linkedin' | 'github';
  url: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  gpa?: string;
  startDate: string;
  endDate: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
}

export interface Profile {
  socialLinks: SocialLink[];
  education: Education[];
  workExperience: WorkExperience[];
  profileComplete: boolean;
}

export const mockProfile: Profile = {
  socialLinks: [
    {
      platform: 'linkedin',
      url: 'https://www.linkedin.com/in/antoine-rebeiz'
    },
    {
      platform: 'github',
      url: 'https://github.com/rebeizantoine'
    }
  ],
  education: [
    {
      id: 'edu-1',
      institution: 'CNAM',
      degree: "Master's",
      field: 'Civil Engineering in Civil Engineering',
      gpa: '3.3',
      startDate: '2018-01',
      endDate: '2025-01'
    },
    {
      id: 'edu-2',
      institution: 'AUF | Simplon.co',
      degree: 'Full Stack Web Development',
      field: 'Full Stack Web Development in Full Stack Web Development',
      startDate: '2023-01',
      endDate: '2024-01'
    }
  ],
  workExperience: [
    {
      id: 'work-1',
      company: 'Nexus IT Solutions',
      title: 'Full-Stack Web Developer',
      description: 'Built and maintained MERN stack applications, improving performance, scalability, and UI/UX consistency',
      startDate: '2024-08',
      endDate: '2025-02'
    },
    {
      id: 'work-2',
      company: 'TechVision Labs',
      title: 'Frontend Developer',
      description: 'Developed responsive React applications with TypeScript, improving load times by 40%',
      startDate: '2022-03',
      endDate: '2024-07'
    }
  ],
  profileComplete: true
};
