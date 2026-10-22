import { AppHeader } from "./components/shell/AppHeader.tsx";
import { profile } from "./data/profile.ts";
import { useCallback, useEffect, useState } from "react";
import { useTabs } from "./hooks/useTabs.ts";
import EndpointTabs from "./components/shell/EndpointTabs.tsx";
import { EndpointSidebar } from "./components/explorer/EndpointSidebar.tsx";
import { endpoints } from "./data/endpoints.ts";
import { EmptyState } from "./components/explorer/EmptyState.tsx";
import { RequestPane } from "./components/explorer/RequestPane.tsx";
import { StatusBar } from "./components/shell/StatusBar.tsx";
import { MobileDrawer } from "./components/shell/MobileDrawer.tsx";

export default function App() {
    const { activeId, tabs, open, close } = useTabs();
    const [drawerOpen, setDrawerOpen] = useState(false);
    const openDrawer = useCallback(() => setDrawerOpen(true), []);
    const closeDrawer = useCallback(() => setDrawerOpen(false), []);
    console.log(tabs);
    useEffect(() => {
        document.title = activeId ? `${activeId} . ${profile.name}` : profile.name;
    }, [activeId]);
    return (
        <div className={"flex h-dvh flex-col"}>
            <AppHeader
                siteName={profile.name}
                activeId={activeId}
                drawerOpen={drawerOpen}
                onMenu={openDrawer}
            >
                <EndpointTabs
                    activeId={activeId}
                    tabs={tabs}
                    onSelect={open}
                    onClose={close}
                ></EndpointTabs>
            </AppHeader>
            <div className={"flex min-h-0 flex-1"}>
                <aside className={"border-border hidden w-65 shrink-0 flex-col border-r md:flex"}>
                    <EndpointSidebar endpoints={endpoints} activeId={activeId} />
                </aside>
                <main className={"flex min-w-0 flex-1 flex-col"}>
                    {activeId === null ? (
                        <EmptyState></EmptyState>
                    ) : (
                        <RequestPane id={activeId} key={activeId} />
                    )}
                </main>
            </div>

            <StatusBar />

            <MobileDrawer open={drawerOpen} onClose={closeDrawer} title={profile.name}>
                <EndpointSidebar
                    endpoints={endpoints}
                    activeId={activeId}
                    onNavigate={closeDrawer}
                />
            </MobileDrawer>
        </div>
    );
}
