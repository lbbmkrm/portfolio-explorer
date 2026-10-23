import { cn } from "../../lib/cn";
import { routeToHash } from "../../lib/route";
import type { Endpoint } from "../../types/api";
import { MethodTag } from "../ui/MethodTag";
import { SectionLabel } from "../ui/SectionLabel";

interface EndpointSidebarProps {
    endpoints: readonly Endpoint[];
    activeId: string | null;
    onNavigate?: () => void;
}

interface GroupProps {
    title: string;
    items: readonly Endpoint[];
    activeId: string | null;
    onNavigate?: () => void;
}

function EndpointGroup({ title, items, activeId, onNavigate }: GroupProps) {
    if (items.length === 0) return null;
    return (
        <div className="flex flex-col gap-2">
            <div className="px-3">
                <SectionLabel>{title}</SectionLabel>
            </div>
            <ul className="flex flex-col gap-1">
                {items.map((endpoint) => {
                    const active = endpoint.id === activeId;
                    return (
                        <li key={endpoint.id}>
                            <a
                                href={routeToHash(endpoint.id)}
                                aria-current={active ? "page" : undefined}
                                onClick={onNavigate}
                                className={cn(
                                    "flex h-11 items-center gap-2 rounded-lg px-3 font-mono text-sm transition-colors md:h-9",
                                    active
                                        ? "bg-surface text-text"
                                        : "text-muted hover:bg-surface hover:text-text",
                                )}
                            >
                                <span className="w-8 shrink-0">
                                    <MethodTag />
                                </span>
                                <span className="truncate">{endpoint.id}</span>
                                {endpoint.badge && (
                                    <span
                                        className={`ml-auto text-xs ${
                                            endpoint.badge.startsWith("2")
                                                ? "text-accent"
                                                : "text-danger"
                                        }`}
                                    >
                                        {endpoint.badge}
                                    </span>
                                )}
                            </a>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

export function EndpointSidebar({ endpoints, activeId, onNavigate }: EndpointSidebarProps) {
    return (
        <nav aria-label="Daftar endpoint" className="flex flex-col gap-6 overflow-y-auto px-3 py-4">
            <EndpointGroup
                title="portfolio-api · v1"
                items={endpoints.filter((e) => e.group === "main")}
                activeId={activeId}
                onNavigate={onNavigate}
            />
            <EndpointGroup
                title="Simulasi error"
                items={endpoints.filter((e) => e.group === "error")}
                activeId={activeId}
                onNavigate={onNavigate}
            />
        </nav>
    );
}
