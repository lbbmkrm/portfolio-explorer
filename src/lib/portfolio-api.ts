import { profile } from "../data/profile";
import { skills } from "../data/skills";
import { projects } from "../data/projects";
import type { ApiResponse } from "../types/api";
import type { Profile, Skill, Project } from "../types/portfolio";

export type RouteResult =
    | { route: "/profile"; response: ApiResponse<Profile> }
    | { route: "/skills"; response: ApiResponse<Skill[]> }
    | { route: "/projects"; response: ApiResponse<Project[]> }
    | { route: null; requestedId: string; response: ApiResponse<null> };

function ok<T>(message: string, data: T): ApiResponse<T> {
    return { status: 200, message, data };
}

export function request(id: string): RouteResult {
    console.log("portfolio-api:request id", id);
    switch (id) {
        case "/profile":
            return {
                route: "/profile",
                response: ok("Profile retrieved successfully", profile),
            };
        case "/skills":
            return {
                route: "/skills",
                response: ok("Skills retrieved successfully", skills),
            };
        case "/projects":
            return {
                route: "/projects",
                response: ok("Projects retrieved successfully", projects),
            };
        default:
            return {
                route: null,
                requestedId: id,
                response: { status: 404, message: "Endpoint not found", data: null },
            };
    }
}

export function statusText(status: number): string {
    switch (status) {
        case 200:
            return "OK";
        case 404:
            return "Not Found";
        default:
            return "";
    }
}
