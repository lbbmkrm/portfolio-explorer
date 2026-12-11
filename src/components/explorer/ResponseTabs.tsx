type ResponseTab = "preview" | "json";

interface ResponseTabsProps {
    active: ResponseTab;
    onChange: (tab: ResponseTab) => void;
}

export function ResponseTabs({ active, onChange }: ResponseTabsProps) {
    const tabs: { id: ResponseTab; label: string }[] = [
        { id: "preview", label: "Preview" },
        { id: "json", label: "JSON" },
    ];

    return (
        <div className="flex items-center gap-5" role="tablist" aria-label="Response view">
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active === tab.id}
                    onClick={() => onChange(tab.id)}
                    className={`border-b-2 py-3 text-sm transition-colors ${
                        active === tab.id
                            ? "border-text text-text font-medium"
                            : "text-muted hover:text-text border-transparent"
                    }`}
                >
                    {tab.label}
                </button>
            ))}
        </div>
    );
}
