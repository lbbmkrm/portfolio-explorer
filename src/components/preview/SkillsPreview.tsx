import type { Endpoint } from "../../types/api";
import type { Skill, SkillCategory } from "../../types/portfolio";
import { Chip } from "../ui/Chip";
import { SectionLabel } from "../ui/SectionLabel";
import { EndpointLinks } from "./EndpointLinks";

interface SkillsPreviewProps {
    skills: readonly Skill[];
    nextEndpoints: readonly Endpoint[];
}

const categories: ReadonlyArray<{ id: SkillCategory; label: string }> = [
    { id: "frontend", label: "Frontend Development" },
    { id: "backend", label: "Backend Development" },
    { id: "database", label: "Database" },
    { id: "tools", label: "Tools and Workflow" },
];

export function SkillsPreview({ skills, nextEndpoints }: SkillsPreviewProps) {
    return (
        <article className="flex max-w-3xl flex-col gap-8">
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Skills</h1>

            {categories.map(({ id, label }) => {
                const items = skills.filter((skill) => skill.category === id);
                if (items.length === 0) return null;
                return (
                    <section key={id} className="flex flex-col gap-3">
                        <SectionLabel>{label}</SectionLabel>
                        <ul className="flex flex-wrap gap-2">
                            {items.map((skill) => (
                                <li key={`${skill.category}-${skill.name}`}>
                                    <Chip>{skill.name}</Chip>
                                </li>
                            ))}
                        </ul>
                    </section>
                );
            })}

            <EndpointLinks title="Endpoint berikutnya" endpoints={nextEndpoints} />
        </article>
    );
}
