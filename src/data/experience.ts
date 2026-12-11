import type { Experience } from "../types/portfolio";

export const experiences: Experience[] = [
    {
        id: "web-developer-internship",
        role: "Web Developer Intern",
        organization: "CodingLab, Medan, Indonesia",
        type: "internship",
        startDate: "2024-10",
        endDate: "2025-01",
        description:
            "Independently developed a web-based store management application using Laravel under mentor supervision.",
        highlights: [
            "Managed source code using Git for version control.",
            "Participated in code reviews as part of the development process.",
        ],
        technologies: ["Laravel", "Git"],
    },
    {
        id: "backend-developer-internship",
        role: "Backend Developer Intern",
        organization: "Labani Media Nusantara, Medan, Indonesia",
        type: "internship",
        startDate: "2025-04",
        endDate: "2025-07",
        description:
            "Developed a REST API with Laravel and MySQL for a collaborative project with fellow interns.",
        highlights: [
            "Tested and validated API endpoints with Postman during development.",
            "Used Git for team collaboration.",
            "Presented project results to mentors.",
        ],
        technologies: ["Laravel", "MySQL", "Postman", "Git"],
    },
    {
        id: "portfolio-development",
        role: "Frontend Developer",
        organization: "Personal Portfolio",
        type: "project",
        startDate: "2026-01",
        description:
            "Developing a personal portfolio website with an API-client-inspired interface using React and TypeScript.",
        highlights: [
            "Built reusable React components with TypeScript.",
            "Implemented simulated API endpoints for portfolio data.",
        ],
        technologies: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    },
];
