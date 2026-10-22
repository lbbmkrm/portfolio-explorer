export type SkillCategory = "frontend" | "backend" | "database" | "tools";

export interface Skill {
    name: string;
    category: SkillCategory;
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
