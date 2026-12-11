import type { Skill } from "../types/portfolio";

export const skills: Skill[] = [
    // Bahasa
    { name: "PHP", category: "bahasa" },
    { name: "JavaScript", category: "bahasa" },
    { name: "TypeScript", category: "bahasa" },
    { name: "SQL", category: "bahasa" },

    // Framework
    { name: "Laravel", category: "framework" },
    { name: "Express", category: "framework" },
    { name: "React", category: "framework" },
    { name: "Vue", category: "framework" },
    { name: "Livewire", category: "framework" },

    // Library
    { name: "Prisma", category: "library" },
    { name: "Alpine.js", category: "library" },
    { name: "Tailwind CSS", category: "library" },
    { name: "Bootstrap", category: "library" },

    // Database
    { name: "MySQL / MariaDB", category: "database" },
    { name: "PostgreSQL", category: "database" },

    // Konsep
    { name: "REST API", category: "konsep" },
    { name: "Autentikasi", category: "konsep", note: "JWT, session" },
    { name: "Otorisasi", category: "konsep", note: "RBAC" },
    { name: "Validasi dan error handling", category: "konsep" },
    { name: "Pagination, filter, dan pencarian", category: "konsep" },
    { name: "Dokumentasi API", category: "konsep", note: "Swagger/OpenAPI" },
    { name: "Integration test", category: "konsep" },

    // Tools
    { name: "Git", category: "tools", note: "GitHub" },
    { name: "PHPUnit/Pest", category: "tools" },
    { name: "Jest/Vitest + Supertest", category: "tools" },
    { name: "Postman", category: "tools" },
    { name: "Vite", category: "tools" },
    { name: "GitHub Actions", category: "tools", note: "CI/CD" },
    { name: "Linux VPS", category: "tools" },
    { name: "PaaS", category: "tools" },
];
