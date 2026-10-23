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
    email?: string;
    githubUrl?: string;
    linkedinUrl?: string;
    cvUrl?: string;
    avatarUrl?: string;
}

export interface Project {
    slug: string;
    name: string;
    description: string;
    technologies: string[];
    repositoryUrl?: string;
    demoUrl?: string;
}
