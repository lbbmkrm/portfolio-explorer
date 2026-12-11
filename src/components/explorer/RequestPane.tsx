import { useEffect, useRef, useState } from "react";
import { request } from "../../lib/portfolio-api";
import { apiPath } from "../../lib/route";
import { PreviewRenderer } from "./PreviewRenderer";
import { RequestBar } from "./RequestBar";
import { ResponseStatus } from "./ResponseStatus";
import { ResponseTabs } from "./ResponseTabs";
import { JsonRenderer } from "./JsonRenderer.tsx";

const SIMULATED_DELAY_MS = 200;

export function RequestPane({ id }: { id: string }) {
    const [result, setResult] = useState(() => request(id));
    const [sending, setSending] = useState(false);
    const [activeTab, setActiveTab] = useState<"preview" | "json">("preview");
    const timer = useRef<number | undefined>(undefined);

    useEffect(() => () => window.clearTimeout(timer.current), []);

    function send() {
        const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (instant) {
            setResult(request(id));
            return;
        }
        setSending(true);
        timer.current = window.setTimeout(() => {
            setResult(request(id));
            setSending(false);
        }, SIMULATED_DELAY_MS);
    }

    return (
        <section
            id="request-panel"
            role="tabpanel"
            aria-label={`Response ${apiPath(id)}`}
            className="flex min-h-0 flex-1 flex-col"
        >
            <RequestBar path={apiPath(id)} sending={sending} onSend={send} />
            <div className="border-border flex shrink-0 items-center justify-between gap-3 border-b px-4 md:px-6">
                <ResponseTabs active={activeTab} onChange={setActiveTab} />
                <ResponseStatus response={result.response} sending={sending} />
            </div>
            <div
                aria-busy={sending}
                className="min-h-0 flex-1 overflow-y-auto px-4 py-6 md:px-6 md:py-12"
            >
                {activeTab === "preview" ? (
                    <PreviewRenderer result={result} />
                ) : (
                    <JsonRenderer result={result} />
                )}
            </div>
        </section>
    );
}
