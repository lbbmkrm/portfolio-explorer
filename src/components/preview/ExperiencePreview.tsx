import type { Experience } from "../../types/portfolio";
import type { Endpoint } from "../../types/api";
import { SectionLabel } from "../ui/SectionLabel";
import { Chip } from "../ui/Chip";
import { EndpointLinks } from "./EndpointLinks";

interface ExperiencePreviewProps {
    experiences: Experience[];
    nextEndpoints: Endpoint[];
}

function formatDate(value: string): string {
    if (!/^\d{4}-\d{2}$/.test(value)) return "Date to be added";
    const [year, month] = value.split("-");
    const date = new Date(Number(year), Number(month) - 1);

    return new Intl.DateTimeFormat("en", {
        month: "short",
        year: "numeric",
    }).format(date);
}

const typeLabels: Record<Experience["type"], string> = {
    work: "Work",
    internship: "Internship",
    project: "Project",
    organization: "Organization",
};

export function ExperiencePreview({ experiences, nextEndpoints }: ExperiencePreviewProps) {
    return (
        <div className="mx-auto w-full max-w-3xl space-y-8">
            <div className="space-y-2">
                <SectionLabel>EXPERIENCE</SectionLabel>
                <h2 className="text-2xl font-semibold tracking-tight">Experience</h2>
                <p className="text-muted text-sm">A collection of experiences and projects.</p>
            </div>

            <div className="space-y-8">
                {experiences.map((experience) => (
                    <article key={experience.id} className="border-border relative border-l pl-5">
                        <div className="border-border bg-surface absolute top-1.5 -left-[5px] size-2.5 rounded-full border" />

                        <div className="space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-muted text-xs font-medium">
                                    {formatDate(experience.startDate)}
                                    {" — "}
                                    {experience.endDate
                                        ? formatDate(experience.endDate)
                                        : "Present"}
                                </span>

                                <span className="border-border text-muted rounded-md border px-2 py-1 text-xs">
                                    {typeLabels[experience.type]}
                                </span>
                            </div>

                            <div>
                                <h3 className="font-semibold">{experience.role}</h3>
                                <p className="text-muted text-sm">{experience.organization}</p>
                            </div>

                            <p className="text-muted text-sm leading-relaxed">
                                {experience.description}
                            </p>

                            {experience.highlights && experience.highlights.length > 0 && (
                                <ul className="text-muted list-disc space-y-1 pl-5 text-sm">
                                    {experience.highlights.map((highlight) => (
                                        <li key={highlight}>{highlight}</li>
                                    ))}
                                </ul>
                            )}

                            {experience.technologies && experience.technologies.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                    {experience.technologies.map((technology) => (
                                        <Chip key={technology}>{technology}</Chip>
                                    ))}
                                </div>
                            )}
                        </div>
                    </article>
                ))}
            </div>

            <EndpointLinks title="Endpoint berikutnya" endpoints={nextEndpoints} />
        </div>
    );
}
