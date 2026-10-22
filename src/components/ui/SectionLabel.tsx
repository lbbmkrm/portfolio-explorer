import type { ReactNode } from "react";

export function SectionLabel({ children }: { children: ReactNode }) {
    return (
        <h2 className="text-muted font-mono text-xs font-medium tracking-widest uppercase">
            {children}
        </h2>
    );
}
