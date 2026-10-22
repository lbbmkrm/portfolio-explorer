import type { ReactNode } from "react";
import { MethodTag } from "../ui/MethodTag.tsx";

interface AppHeaderProps {
    siteName: string;
    activeId: string | null;
    drawerOpen: boolean;
    onMenu: () => void;
    children: ReactNode;
}

export default function AppHeader({
    siteName,
    activeId,
    drawerOpen,
    onMenu,
    children,
}: AppHeaderProps) {
    return (
        <header className="app-header border-border flex h-12 shrink-0 border-b">
            <div className="border-border hidden w-65 shrink-0 items-center gap-3 border-r px-4 md:flex">
                <span aria-hidden={true} className={"bg-accent size-3 rounded"}></span>
                <span className="truncate font-mono text-sm font-medium">{siteName}</span>
            </div>
            <div className={"hidden min-w-0 flex-1 md:flex"}>{children}</div>
            {/* Mobile menu */}
            <button
                type={"button"}
                aria-label={"menu"}
                aria-haspopup={"dialog"}
                aria-expanded={drawerOpen}
                onClick={onMenu}
                className={"text-text grid w-12 shrink-0 place-items-center md:hidden"}
            >
                <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    aria-hidden="true"
                >
                    <path d="M3 6h14M3 10h14M3 14h14" />
                </svg>
            </button>
            <div className={"flex min-w-0 flex-1 items-center gap-2 font-mono text-sm md:hidden"}>
                {activeId === null ? (
                    <span className={"text-muted"}>Tidak ada request</span>
                ) : (
                    <>
                        <MethodTag />
                        <span className={"truncate"}>{activeId}</span>
                    </>
                )}
            </div>
            <span
                aria-hidden={true}
                className={"bg-accent mr-4 size-3 shrink-0 self-center rounded md:hidden"}
            />
        </header>
    );
}
