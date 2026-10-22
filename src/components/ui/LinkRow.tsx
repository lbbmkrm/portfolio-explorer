interface LinkRowProps {
    label: string;
    value: string;
    href: string;
    external?: boolean;
}

export function LinkRow({ label, value, href, external = false }: LinkRowProps) {
    return (
        <a
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="border-border text-text hover:bg-surface flex min-h-11 w-full items-center justify-between gap-3 rounded-lg border px-4 text-sm font-medium transition-colors sm:w-auto sm:justify-start"
        >
            <span>{label}</span>
            <span className="text-muted font-mono text-xs font-normal">{value}</span>
        </a>
    );
}
