import type { Certification } from "../../types/portfolio";
import type { Endpoint } from "../../types/api";
import { EndpointLinks } from "./EndpointLinks";
import { SectionLabel } from "../ui/SectionLabel";

interface CertificationsPreviewProps {
    certifications: readonly Certification[];
    nextEndpoints: readonly Endpoint[];
}

export function CertificationsPreview({
    certifications,
    nextEndpoints,
}: CertificationsPreviewProps) {
    return (
        <article className="flex max-w-3xl flex-col gap-8">
            <header className="flex flex-col gap-3">
                <SectionLabel>CERTIFICATIONS</SectionLabel>
                <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Certifications</h1>
            </header>

            <ul className="flex flex-col gap-3">
                {certifications.map((certification) => (
                    <li
                        key={certification.name}
                        className="border-border bg-surface flex flex-col gap-1 rounded-xl border p-5 md:p-6"
                    >
                        <h2 className="font-semibold">{certification.name}</h2>
                        <p className="text-muted text-sm">{certification.issuer}</p>
                    </li>
                ))}
            </ul>

            <EndpointLinks title="Endpoint berikutnya" endpoints={nextEndpoints} />
        </article>
    );
}
