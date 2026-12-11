import type { Endpoint } from "../../types/api";
import type { Project } from "../../types/portfolio";
import { Chip } from "../ui/Chip";
import { SectionLabel } from "../ui/SectionLabel";
import { EndpointLinks } from "./EndpointLinks";

interface ProjectsPreviewProps {
    projects: readonly Project[];
    nextEndpoints: readonly Endpoint[];
}

export function ProjectsPreview({ projects, nextEndpoints }: ProjectsPreviewProps) {
    return (
        <article className="flex max-w-3xl flex-col gap-8">
            <header className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                    <span className="text-muted font-mono text-sm">GET</span>
                    <span className="text-muted text-sm">Portfolio Projects</span>
                </div>

                <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Projects</h1>

                <p className="text-muted leading-relaxed">
                    A selection of projects I have worked on.
                </p>
            </header>

            {projects.length === 0 ? (
                <p className="text-muted">No projects available yet.</p>
            ) : (
                <div className="flex flex-col gap-5">
                    {projects.map((project, index) => (
                        <section
                            key={project.slug}
                            className="border-border bg-surface hover:border-muted flex flex-col gap-5 rounded-xl border p-5 transition-colors md:p-6"
                        >
                            <div className="flex items-start gap-4">
                                <span className="text-muted font-mono text-sm">
                                    {String(index + 1).padStart(2, "0")}
                                </span>

                                <div className="flex min-w-0 flex-1 flex-col gap-2">
                                    <h2 className="text-xl font-semibold tracking-tight">
                                        {project.name}
                                    </h2>
                                    {(project.period || project.role) && (
                                        <p className="text-muted font-mono text-xs">
                                            {[project.period, project.role]
                                                .filter(Boolean)
                                                .join(" · ")}
                                        </p>
                                    )}

                                    <p className="text-muted leading-relaxed">
                                        {project.description}
                                    </p>
                                </div>
                            </div>

                            {project.highlights && project.highlights.length > 0 && (
                                <ul className="text-muted list-disc space-y-1 pl-5 text-sm leading-relaxed">
                                    {project.highlights.map((highlight) => (
                                        <li key={highlight}>{highlight}</li>
                                    ))}
                                </ul>
                            )}

                            <div className="flex flex-col gap-3">
                                <SectionLabel>Technologies</SectionLabel>

                                <div className="flex flex-wrap gap-2">
                                    {project.technologies.map((technology) => (
                                        <Chip key={technology}>{technology}</Chip>
                                    ))}
                                </div>
                            </div>

                            {(project.repositoryUrl || project.demoUrl) && (
                                <div className="border-border flex flex-wrap items-center gap-4 border-t pt-4">
                                    {project.repositoryUrl && (
                                        <a
                                            href={project.repositoryUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-text hover:text-muted inline-flex min-h-10 items-center gap-2 text-sm font-medium transition-colors"
                                        >
                                            Source Code
                                            <span aria-hidden="true">↗</span>
                                        </a>
                                    )}

                                    {project.demoUrl && (
                                        <a
                                            href={project.demoUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-text hover:text-muted inline-flex min-h-10 items-center gap-2 text-sm font-medium transition-colors"
                                        >
                                            Live Demo
                                            <span aria-hidden="true">↗</span>
                                        </a>
                                    )}
                                </div>
                            )}
                        </section>
                    ))}
                </div>
            )}

            <EndpointLinks title="Endpoint berikutnya" endpoints={nextEndpoints} />
        </article>
    );
}
