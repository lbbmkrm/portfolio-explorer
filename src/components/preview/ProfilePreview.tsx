import type { Endpoint } from "../../types/api";
import type { Profile } from "../../types/portfolio";
import { LinkRow } from "../ui/LinkRow";
import { EndpointLinks } from "./EndpointLinks";

interface ProfilePreviewProps {
    profile: Profile;
    nextEndpoints: readonly Endpoint[];
}

interface ContactLink {
    label: string;
    value: string;
    href: string;
    external: boolean;
}

function displayUrl(url: string): string {
    return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function buildLinks(profile: Profile): ContactLink[] {
    const links: ContactLink[] = [];
    if (profile.phone) {
        links.push({
            label: "Phone",
            value: `+${profile.phone}`,
            href: `tel:+${profile.phone}`,
            external: false,
        });
    }
    if (profile.email) {
        links.push({
            label: "Email",
            value: profile.email,
            href: `mailto:${profile.email}`,
            external: false,
        });
    }
    if (profile.githubUrl) {
        links.push({
            label: "GitHub",
            value: displayUrl(profile.githubUrl),
            href: profile.githubUrl,
            external: true,
        });
    }
    if (profile.linkedinUrl) {
        links.push({
            label: "LinkedIn",
            value: displayUrl(profile.linkedinUrl),
            href: profile.linkedinUrl,
            external: true,
        });
    }
    if (profile.websiteUrl) {
        links.push({
            label: "Website",
            value: displayUrl(profile.websiteUrl),
            href: profile.websiteUrl,
            external: true,
        });
    }
    if (profile.cvUrl) {
        links.push({
            label: "CV",
            value: displayUrl(profile.cvUrl),
            href: profile.cvUrl,
            external: true,
        });
    }
    return links;
}

export function ProfilePreview({ profile, nextEndpoints }: ProfilePreviewProps) {
    const links = buildLinks(profile);

    return (
        <article className="flex max-w-3xl flex-col gap-8">
            <header className="flex flex-wrap items-center gap-6">
                {profile.avatarUrl && (
                    <img
                        src={profile.avatarUrl}
                        alt=""
                        width={96}
                        height={96}
                        className="border-border size-24 rounded-xl border object-cover"
                    />
                )}
                <div className="flex flex-col gap-2">
                    <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                        {profile.name}
                    </h1>
                    <p className="text-accent font-mono text-sm">{profile.role}</p>
                    {profile.location && (
                        <p className="text-muted font-mono text-sm">{profile.location}</p>
                    )}
                </div>
            </header>

            <p className="text-muted text-lg leading-7">{profile.summary}</p>

            {links.length > 0 && (
                <ul className="flex flex-wrap gap-3">
                    {links.map((link) => (
                        <li key={link.label} className="max-sm:w-full">
                            <LinkRow {...link} />
                        </li>
                    ))}
                </ul>
            )}

            <EndpointLinks title="Endpoint berikutnya" endpoints={nextEndpoints} />
        </article>
    );
}
