export function StatusBar() {
    return (
        <footer className="border-border text-muted flex h-8 shrink-0 items-center justify-between border-t px-4 font-mono text-xs">
            <span className="flex items-center gap-2">
                <span aria-hidden="true" className="bg-accent size-2 rounded-full" />
                local network
            </span>
            <span className="hidden sm:inline">portfolio-api v1</span>
        </footer>
    );
}
