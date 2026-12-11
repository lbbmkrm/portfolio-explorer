export type SkillCategory = "bahasa" | "framework" | "library" | "database" | "konsep" | "tools";

export interface Skill {
    name: string;
    category: SkillCategory;
    note?: string;
}
export interface Profile {
    name: string;
    role: string;
    location?: string;
    summary: string;
    phone?: string;
    email?: string;
    githubUrl?: string;
    linkedinUrl?: string;
    websiteUrl?: string;
    cvUrl?: string;
    avatarUrl?: string;
}

export interface Project {
    slug: string;
    name: string;
    description: string;
    technologies: string[];
    period?: string;
    role?: string;
    highlights?: string[];
    repositoryUrl?: string;
    demoUrl?: string;
}

export interface Experience {
    id: string;
    role: string;
    organization: string;
    type: "work" | "internship" | "project" | "organization";
    startDate: string;
    endDate?: string;
    description: string;
    highlights?: string[];
    technologies?: string[];
}

export interface Education {
    degree: string;
    institution: string;
    location: string;
    startDate: string;
    expectedGraduation: string;
    gpa: string;
}

export interface Certification {
    name: string;
    issuer: string;
}
