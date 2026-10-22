import type { Endpoint } from "../types/api.ts";

export const endpoints: Endpoint[] = [
    {
        id: "/profile",
        group: "main",
    },
    {
        id: "/skills",
        group: "main",
    },
    {
        id: "/unknown",
        group: "error",
    },
];
