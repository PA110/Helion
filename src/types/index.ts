export interface Resume {
  personalInfo: PersonalInfo;
  experience: Experience[];
  education: Education[];
  skills: string[];
}

export interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
  linkedin?: string;
  website?: string;
}

export interface Experience {
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  bullets: string[];
}

export interface Education {
  institution: string;
  degree: string;
  fieldOfStudy: string;
  graduationDate: string;
}

export interface TailorRequest {
  resumeId: string;
  jobDescription: string;
  companyName: string;
  jobTitle: string;
}

export interface TailorResponse {
  tailoredResume: Resume;
  coverLetter: string;
}

export interface ApplyRequest {
  applicationId: string;
  consent: boolean;
  qaData: Record<string, any>;
}
