import { routeToHash } from "../../lib/route";
import type { Endpoint } from "../../types/api";
import { MethodTag } from "../ui/MethodTag";
import { SectionLabel } from "../ui/SectionLabel";

interface EndpointLinksProps {
    title: string;
    endpoints: readonly Endpoint[];
}

export function EndpointLinks({ title, endpoints }: EndpointLinksProps) {
    if (endpoints.length === 0) return null;
    return (
        <section className="flex flex-col gap-3">
            <SectionLabel>{title}</SectionLabel>
            <ul className="flex flex-wrap gap-3">
                {endpoints.map((endpoint) => (
                    <li key={endpoint.id}>
                        <a
                            href={routeToHash(endpoint.id)}
                            className="border-border bg-surface text-text hover:border-muted inline-flex min-h-11 items-center gap-3 rounded-lg border px-4 font-mono text-sm transition-colors"
                        >
                            <MethodTag />
                            <span>{endpoint.id}</span>
                            <span aria-hidden="true">→</span>
                        </a>
                    </li>
                ))}
            </ul>
        </section>
    );
}
