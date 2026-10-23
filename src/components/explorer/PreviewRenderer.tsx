import { endpoints } from "../../data/endpoints";
import type { RouteResult } from "../../lib/portfolio-api";
import { NotFoundPreview } from "../preview/NotFoundPreview";
import { ProfilePreview } from "../preview/ProfilePreview";
import { SkillsPreview } from "../preview/SkillsPreview";
import { ProjectsPreview } from "../preview/ProjectsPreview.tsx";

export function PreviewRenderer({ result }: { result: RouteResult }) {
    const others = endpoints.filter((e) => e.group === "main" && e.id !== result.route);

    switch (result.route) {
        case "/profile":
            return <ProfilePreview profile={result.response.data} nextEndpoints={others} />;
        case "/skills":
            return <SkillsPreview skills={result.response.data} nextEndpoints={others} />;

        case "/projects":
            return <ProjectsPreview projects={result.response.data} nextEndpoints={others} />;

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
