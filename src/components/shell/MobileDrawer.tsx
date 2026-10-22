import { useEffect, useRef, type ReactNode } from "react";

interface MobileDrawerProps {
    open: boolean;
    onClose: () => void;
    title: string;
    children: ReactNode;
}

export function MobileDrawer({ open, onClose, title, children }: MobileDrawerProps) {
    const ref = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = ref.current;
        if (!dialog) return;
        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close();
    }, [open]);

    useEffect(() => {
        if (!open) return;
        const query = window.matchMedia("(min-width: 768px)");
        const handle = (event: MediaQueryListEvent) => {
            if (event.matches) onClose();
        };
        query.addEventListener("change", handle);
        return () => query.removeEventListener("change", handle);
    }, [open, onClose]);

    return (
        <dialog
            ref={ref}
            onClose={onClose}
            onClick={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
            className="border-border bg-bg text-text m-0 h-full max-h-none w-72 max-w-[85vw] border-r p-0 backdrop:bg-black/60 md:hidden"
        >
            <div className="flex h-full flex-col">
                <div className="border-border flex h-12 shrink-0 items-center justify-between border-b pl-4">
                    <span className="truncate font-mono text-sm font-medium">{title}</span>
                    <button
                        type="button"
                        aria-label="Tutup daftar endpoint"
                        onClick={onClose}
                        className="text-muted hover:text-text grid h-12 w-12 shrink-0 place-items-center transition-colors"
                    >
                        <svg
                            width="16"
                            height="16"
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
                <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
            </div>
        </dialog>
    );
}
