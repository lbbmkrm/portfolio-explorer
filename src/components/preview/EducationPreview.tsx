import type { Education } from "../../types/portfolio";
import type { Endpoint } from "../../types/api";
import { EndpointLinks } from "./EndpointLinks";
import { SectionLabel } from "../ui/SectionLabel";

interface EducationPreviewProps {
    education: readonly Education[];
    nextEndpoints: readonly Endpoint[];
}

export function EducationPreview({ education, nextEndpoints }: EducationPreviewProps) {
    return (
        <article className="flex max-w-3xl flex-col gap-8">
            <header className="flex flex-col gap-3">
                <SectionLabel>EDUCATION</SectionLabel>
                <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Education</h1>
            </header>

            <div className="flex flex-col gap-5">
                {education.map((item) => (
                    <section
                        key={`${item.institution}-${item.degree}`}
                        className="border-border bg-surface flex flex-col gap-3 rounded-xl border p-5 md:p-6"
                    >
                        <h2 className="text-xl font-semibold tracking-tight">{item.degree}</h2>
                        <p className="text-muted">{item.institution}</p>
                        <p className="text-muted text-sm">
                            {item.location} · {item.startDate} – Expected {item.expectedGraduation}
                        </p>
                        <p className="font-mono text-sm">GPA: {item.gpa}</p>
                    </section>
                ))}
            </div>

            <EndpointLinks title="Endpoint berikutnya" endpoints={nextEndpoints} />
        </article>
    );
}
