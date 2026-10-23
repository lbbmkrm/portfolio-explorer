import type { Endpoint } from "../../types/api";
import type { Skill, SkillCategory } from "../../types/portfolio";
import { Chip } from "../ui/Chip";
import { SectionLabel } from "../ui/SectionLabel";
import { EndpointLinks } from "./EndpointLinks";

interface SkillsPreviewProps {
    skills: readonly Skill[];
    nextEndpoints: readonly Endpoint[];
}

const categories: ReadonlyArray<{
    id: SkillCategory;
    label: string;
}> = [
    { id: "bahasa", label: "Languages" },
    { id: "framework", label: "Frameworks" },
    { id: "library", label: "Libraries" },
    { id: "database", label: "Databases" },
    { id: "konsep", label: "Concepts" },
    { id: "tools", label: "Tools" },
];

export function SkillsPreview({ skills, nextEndpoints }: SkillsPreviewProps) {
    const populatedCategories = categories
        .map((category) => ({
            ...category,
            items: skills.filter((skill) => skill.category === category.id),
        }))
        .filter((category) => category.items.length > 0);

    return (
        <article className="flex max-w-3xl flex-col gap-8">
            <header className="flex flex-col gap-3">
                <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Skills</h1>

                <p className="text-muted max-w-2xl leading-7">
                    Technologies and tools I use to build, test, and maintain web applications.
                </p>

                <p className="text-muted font-mono text-xs">
                    {skills.length} skills · {populatedCategories.length} categories
                </p>
            </header>

            <div className="flex flex-col gap-7">
                {populatedCategories.map(({ id, label, items }) => (
                    <section key={id} className="flex flex-col gap-3">
                        <SectionLabel>{label}</SectionLabel>

                        <ul className="flex flex-wrap gap-2">
                            {items.map((skill) => (
                                <li key={`${skill.category}-${skill.name}`}>
                                    <Chip>
                                        {skill.note ? `${skill.name} (${skill.note})` : skill.name}
                                    </Chip>
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </div>

            {skills.length === 0 && <p className="text-muted text-sm">No skills available yet.</p>}

            <EndpointLinks title="Endpoint berikutnya" endpoints={nextEndpoints} />
        </article>
    );
}
