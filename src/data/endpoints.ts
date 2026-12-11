import type { Endpoint } from "../types/api.ts";

export const endpoints: Endpoint[] = [
    {
        id: "/profile",
        group: "main",
        badge: "200",
    },
    {
        id: "/skills",
        group: "main",
        badge: "200",
    },
    {
        id: "/projects",
        group: "main",
        badge: "200",
    },
    {
        id: "/experience",
        group: "main",
        badge: "200",
    },
    {
        id: "/education",
        group: "main",
        badge: "200",
    },
    {
        id: "/certifications",
        group: "main",
        badge: "200",
    },
    {
        id: "/unknown",
        group: "error",
        badge: "404",
    },
];
