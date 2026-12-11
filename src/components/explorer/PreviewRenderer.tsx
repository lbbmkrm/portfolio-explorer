import { endpoints } from "../../data/endpoints";
import type { RouteResult } from "../../lib/portfolio-api";
import { NotFoundPreview } from "../preview/NotFoundPreview";
import { ProfilePreview } from "../preview/ProfilePreview";
import { SkillsPreview } from "../preview/SkillsPreview";
import { ProjectsPreview } from "../preview/ProjectsPreview.tsx";
import { ExperiencePreview } from "../preview/ExperiencePreview.tsx";
import { EducationPreview } from "../preview/EducationPreview.tsx";
import { CertificationsPreview } from "../preview/CertificationsPreview.tsx";

export function PreviewRenderer({ result }: { result: RouteResult }) {
    const others = endpoints.filter((e) => e.group === "main" && e.id !== result.route);

    switch (result.route) {
        case "/profile":
            return <ProfilePreview profile={result.response.data} nextEndpoints={others} />;
        case "/skills":
            return <SkillsPreview skills={result.response.data} nextEndpoints={others} />;

        case "/projects":
            return <ProjectsPreview projects={result.response.data} nextEndpoints={others} />;

        case "/experience":
            return <ExperiencePreview experiences={result.response.data} nextEndpoints={others} />;
        case "/education":
            return <EducationPreview education={result.response.data} nextEndpoints={others} />;
        case "/certifications":
            return (
                <CertificationsPreview
                    certifications={result.response.data}
                    nextEndpoints={others}
                />
            );

        case null:
            return (
                <NotFoundPreview
                    requestedId={result.requestedId}
                    message={result.response.message}
                    available={others}
                />
            );
        default: {
            return result;
        }
    }
}
