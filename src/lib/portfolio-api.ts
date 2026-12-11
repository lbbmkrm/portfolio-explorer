import { profile } from "../data/profile";
import { skills } from "../data/skills";
import { projects } from "../data/projects";
import type { ApiResponse } from "../types/api";
import type {
    Certification,
    Education,
    Experience,
    Profile,
    Project,
    Skill,
} from "../types/portfolio";
import { experiences } from "../data/experience";
import { education } from "../data/education";
import { certifications } from "../data/certifications";

export type RouteResult =
    | { route: "/profile"; response: ApiResponse<Profile> }
    | { route: "/skills"; response: ApiResponse<Skill[]> }
    | { route: "/projects"; response: ApiResponse<Project[]> }
    | { route: "/experience"; response: ApiResponse<Experience[]> }
    | { route: "/education"; response: ApiResponse<Education[]> }
    | { route: "/certifications"; response: ApiResponse<Certification[]> }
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
        case "/experience":
            return {
                route: "/experience",
                response: ok("Experience retrieved successfully", experiences),
            };
        case "/education":
            return {
                route: "/education",
                response: ok("Education retrieved successfully", education),
            };
        case "/certifications":
            return {
                route: "/certifications",
                response: ok("Certifications retrieved successfully", certifications),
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
