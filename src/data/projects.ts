import type { Project } from "../types/portfolio";

export const projects: Project[] = [
    {
        slug: "singgah-ngopi",
        name: "Integrated POS System with Landing Page, Singgah Ngopi",
        description:
            "An integrated point-of-sale system and landing page developed for a local MSME as an undergraduate thesis.",
        technologies: ["PHP", "Laravel", "Livewire", "Tailwind CSS"],
        period: "September – November 2026",
        role: "Sole developer",
        highlights: [
            "Designed, developed, and deployed the system to support daily business operations.",
            "Implemented cashier transactions with receipt generation, product and inventory management, sales reporting, and a business landing page.",
            "Completed Black Box testing with all 34 scenarios passing and implemented automated integration tests for application functionality and access control.",
        ],
        repositoryUrl: "https://github.com/lbbmkrm/singgah-ngopi-app",
        demoUrl: "https://lbbmkrm.singgah-ngopi.me",
    },
    {
        slug: "hris",
        name: "Human Resource Information System",
        description:
            "An in-progress HRIS MVP for managing employee data and leave requests through a centralized web application. It includes JWT authentication, role-based authorization for ADMIN, HR, and EMPLOYEE users, HR summary dashboards, and backend integration tests.",
        technologies: ["React", "TypeScript", "Tailwind CSS", "Express.js", "Prisma", "PostgreSQL"],
        repositoryUrl: "https://github.com/lbbmkrm/hr-information-system.git",
        demoUrl: "https://hris.lbbmkrm.me/",
    },
    {
        slug: "story-app",
        name: "Story App",
        description:
            "A progressive web application for sharing stories with photos and geographic locations. It integrates the Story API with authentication, interactive maps, camera and gallery uploads, IndexedDB favorites, push notifications, and offline support through service worker caching.",
        technologies: ["JavaScript", "Vite", "Leaflet", "IndexedDB", "Workbox", "PWA"],
        repositoryUrl: "https://github.com/lbbmkrm/story-app",
        demoUrl: "https://story-app-pwa.netlify.app",
    },
];
