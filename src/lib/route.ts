export const API_BASE = "/api/v1";
export const DEFAULT_ROUTE = "/profile";
const MAX_ROUTE_LENGTH = 64;

export function apiPath(id: string): string {
    return `${API_BASE}${id}`;
}

export function routeToHash(id: string): string {
    return `#${id}`;
}

export function hashToRoute(hash: string): string {
    let raw = hash.startsWith("#") ? hash.slice(1) : hash;
    try {
        raw = decodeURIComponent(raw);
    } catch {
        //
    }
    const path = "/" + raw.split("/").filter(Boolean).join("/");
    if (path === "/") return DEFAULT_ROUTE;
    return path.slice(0, MAX_ROUTE_LENGTH);
}

export function isUrlInSync(hash: string, activeId: string | null): boolean {
    if (activeId === null) return hash === "" || hash === "#";
    return hashToRoute(hash) === activeId;
}
