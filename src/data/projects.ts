import type { Project } from "../types/portfolio";

export const projects: Project[] = [
    {
        slug: "hris",
        name: "Human Resource Information System",
        description:
            "A web-based HRIS application for managing employee information and leave requests.",
        technologies: ["React", "TypeScript", "Tailwind CSS", "Express.js", "Prisma", "PostgreSQL"],
        repositoryUrl: "https://github.com/lbbmkrm/hr-information-system.git",
        demoUrl: "https://hr-information-system-seven.vercel.app/login",
    },
];
