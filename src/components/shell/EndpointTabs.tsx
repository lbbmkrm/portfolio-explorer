import { useEffect, useRef, type KeyboardEvent } from "react";
import { cn } from "../../lib/cn.ts";
import { MethodTag } from "../ui/MethodTag.tsx";

interface EndpointTabsProps {
    activeId: string | null;
    tabs: readonly string[];
    onSelect: (id: string) => void;
    onClose: (id: string) => void;
}

export default function EndpointTabs({ activeId, tabs, onSelect, onClose }: EndpointTabsProps) {
    const listRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        listRef.current
            ?.querySelector("[role='tab'][aria-selected='true']")
            ?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }, [activeId]);

    function handleKeyDown(event: KeyboardEvent) {
        const target = event.target as HTMLElement;
        if (target.getAttribute("role") !== "tab" || tabs.length === 0) return;

        const index = activeId === null ? -1 : tabs.indexOf(activeId);
        let next: number;
        switch (event.key) {
            case "ArrowRight":
                next = (index + 1) % tabs.length;
                break;
            case "ArrowLeft":
                next = (index - 1 + tabs.length) % tabs.length;
                break;
            case "Home":
                next = 0;
                break;
            case "End":
                next = tabs.length - 1;
                break;
            default:
                return;
        }

        event.preventDefault();
        onSelect(tabs[next]);
        requestAnimationFrame(() => {
            listRef.current
                ?.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]')
                ?.focus();
        });
    }

    return (
        <div
            ref={listRef}
            role="tablist"
            aria-label="Request yang terbuka"
            onKeyDown={handleKeyDown}
            className="flex min-w-0 flex-1 scrollbar-none overflow-x-auto"
        >
            {tabs.map((id) => {
                const active = id === activeId;
                return (
                    <div
                        key={id}
                        role="presentation"
                        className={cn(
                            "border-border flex shrink-0 items-stretch border-t-2 border-r",
                            active ? "border-t-accent bg-surface" : "border-t-transparent",
                        )}
                    >
                        <button
                            type="button"
                            role="tab"
                            aria-selected={active}
                            aria-controls={active ? "request-panel" : undefined}
                            tabIndex={active ? 0 : -1}
                            onClick={() => onSelect(id)}
                            className={cn(
                                "flex max-w-56 items-center gap-2 pr-1 pl-4 font-mono text-sm transition-colors",
                                active ? "text-text" : "text-muted hover:text-text",
                            )}
                        >
                            <MethodTag />
                            <span className="truncate">{id}</span>
                        </button>
                        <button
                            type="button"
                            aria-label={`Tutup tab ${id}`}
                            onClick={() => onClose(id)}
                            className="text-muted hover:text-text grid w-9 place-items-center transition-colors"
                        >
                            <svg
                                width="12"
                                height="12"
                                viewBox="0 0 12 12"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                aria-hidden="true"
                            >
                                <path d="M3 3l6 6M9 3l-6 6" />
                            </svg>
                        </button>
                    </div>
                );
            })}
        </div>
    );
}
