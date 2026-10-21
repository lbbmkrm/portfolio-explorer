import AppHeader from "./components/shell/AppHeader.tsx";
import { profile } from "./data/profile.ts";
import { useCallback, useEffect, useState } from "react";
import { useTabs } from "./hooks/useTabs.ts";
import EndpointTabs from "./components/shell/EndpointTabs.tsx";

export default function App() {
	const { activeId, tabs, open, close } = useTabs();
	const [drawerOpen, setDrawerOpen] = useState(false);
	const openDrawer = useCallback(() => setDrawerOpen(true), []);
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
		</div>
	);
}
