import { useEffect, useRef, useState } from "react";
import { cn } from "../../lib/cn";
import { statusText } from "../../lib/portfolio-api";
import type { ApiResponse } from "../../types/api";
import { Button } from "../ui/Button";

interface ResponseStatusProps {
    response: ApiResponse<unknown>;
    sending: boolean;
}

type CopyState = "idle" | "ok" | "fail";

export function ResponseStatus({ response, sending }: ResponseStatusProps) {
    const [copy, setCopy] = useState<CopyState>("idle");
    const timer = useRef<number | undefined>(undefined);

    useEffect(() => () => window.clearTimeout(timer.current), []);

    async function handleCopy() {
        let next: CopyState = "ok";
        try {
            await navigator.clipboard.writeText(JSON.stringify(response, null, 2));
        } catch {
            next = "fail";
        }
        setCopy(next);
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setCopy("idle"), 2000);
    }

    const success = response.status >= 200 && response.status < 300;

    return (
        <div className="flex items-center gap-3 md:gap-4">
            <span
                role="status"
                className={cn(
                    "font-mono text-xs",
                    sending ? "text-muted" : success ? "text-accent" : "text-danger",
                )}
            >
                {sending ? "Sending…" : `${response.status} ${statusText(response.status)}`.trim()}
            </span>
            <Button variant="outline" size="sm" onClick={handleCopy}>
                {copy === "ok" ? "Copied" : copy === "fail" ? "Gagal menyalin" : "Copy JSON"}
            </Button>
            <span className="sr-only" aria-live="polite">
                {copy === "ok" ? "Response disalin" : copy === "fail" ? "Gagal menyalin" : ""}
            </span>
        </div>
    );
}
