export interface SkillCategory {
  title: string;
  skills: {
    name: string;
    level: number; // 0 to 100
    category: 'Programming' | 'Tools' | 'Hardware' | 'Soft Skills';
    iconName: string;
    description: string;
  }[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  university: string;
  expectedGraduation: string;
  period: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  duration?: string;
  certificateId?: string;
  skills: string[];
  description: string;
  imageThumbnail: string;
  verifyUrl?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  metrics: { label: string; value: string }[];
  featured: boolean;
  codeSnippet?: string;
}

export interface ResumeData {
  personalInfo: {
    name: string;
    email: string;
    location: string;
    university: string;
    institution: string;
    degree: string;
    graduationYear: string;
    objective: string;
    languages: string[];
    strengths: string[];
  };
  skills: SkillCategory[];
  certifications: CertificationItem[];
  projects: ProjectItem[];
  extracurriculars: string[];
}
