import type { ReactNode } from "react";

export function Chip({ children }: { children: ReactNode }) {
    return (
        <span className="border-border text-text inline-block rounded-lg border px-3 py-1 font-mono text-xs">
            {children}
        </span>
    );
}
