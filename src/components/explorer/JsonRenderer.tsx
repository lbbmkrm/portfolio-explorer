import type { RouteResult } from "../../lib/portfolio-api";

interface JsonRendererProps {
    result: RouteResult;
}

export function JsonRenderer({ result }: JsonRendererProps) {
    const json = JSON.stringify(result.response, null, 2);

    return (
        <pre className="border-border bg-surface overflow-x-auto rounded-lg border p-4 font-mono text-sm leading-relaxed">
            <code>{json}</code>
        </pre>
    );
}
