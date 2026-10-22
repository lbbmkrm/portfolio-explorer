import { apiPath } from "../../lib/route";
import type { Endpoint } from "../../types/api";
import { EndpointLinks } from "./EndpointLinks";

interface NotFoundPreviewProps {
    requestedId: string;
    message: string;
    available: readonly Endpoint[];
}

export function NotFoundPreview({ requestedId, message, available }: NotFoundPreviewProps) {
    return (
        <article className="flex max-w-3xl flex-col gap-8">
            <div className="flex flex-col gap-3">
                <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                    <span className="text-danger">404</span> {message}
                </h1>
                <p className="text-muted text-lg leading-7">
                    Tidak ada endpoint untuk{" "}
                    <code className="text-text font-mono text-base break-all">
                        GET {apiPath(requestedId)}
                    </code>
                    . Ini adalah simulasi, tidak ada server yang memprosesnya.
                </p>
            </div>
            <EndpointLinks title="Endpoint yang tersedia" endpoints={available} />
        </article>
    );
}
