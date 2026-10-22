import { cn } from "../../lib/cn";

export type ResponseTabId = "preview";

const tabs: ReadonlyArray<{ id: ResponseTabId; label: string }> = [
    { id: "preview", label: "Preview" },
];

export function ResponseTabs({ active }: { active: ResponseTabId }) {
    return (
        <div role="tablist" aria-label="Tampilan response" className="flex">
            {tabs.map((tab) => {
                const selected = tab.id === active;
                return (
                    <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        className={cn(
                            "h-11 border-b-2 px-4 text-sm",
                            selected
                                ? "border-accent text-text font-semibold"
                                : "text-muted border-transparent font-medium",
                        )}
                    >
                        {tab.label}
                    </button>
                );
            })}
        </div>
    );
}
