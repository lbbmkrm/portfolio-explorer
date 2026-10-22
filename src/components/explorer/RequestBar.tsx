import { Button } from "../ui/Button";
import { MethodTag } from "../ui/MethodTag";

interface RequestBarProps {
    path: string;
    sending: boolean;
    onSend: () => void;
}

export function RequestBar({ path, sending, onSend }: RequestBarProps) {
    return (
        <form
            onSubmit={(event) => {
                event.preventDefault();
                onSend();
            }}
            className="flex shrink-0 items-center gap-3 px-4 py-4 md:px-6"
        >
            <div className="border-border bg-surface flex h-11 items-center rounded-lg border px-3 md:px-4">
                <MethodTag />
            </div>
            <input
                readOnly
                aria-label="URL endpoint"
                value={path}
                className="border-border bg-bg text-text h-11 min-w-0 flex-1 rounded-lg border px-3 font-mono text-sm md:px-4"
            />
            <Button type="submit" disabled={sending} className="min-w-24">
                {sending ? "Sending…" : "Send"}
            </Button>
        </form>
    );
}
