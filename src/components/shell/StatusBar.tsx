export function StatusBar() {
    return (
        <footer className="flex h-8 shrink-0 items-center justify-between border-t border-border px-4 font-mono text-xs text-muted">
      <span className="flex items-center gap-2">
        <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
        local network
      </span>
            <span className="hidden sm:inline">portfolio-api v1</span>
        </footer>
    )
}
