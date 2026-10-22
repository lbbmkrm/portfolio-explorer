import { DEFAULT_ROUTE, routeToHash } from "../../lib/route";

export function EmptyState() {
    return (
        <div className="grid flex-1 place-items-center px-6">
            <div className="flex max-w-sm flex-col items-center gap-4 text-center">
                <h1 className="text-xl font-semibold">Belum ada request yang terbuka</h1>
                <p className="text-muted">Pilih endpoint di sidebar, atau buka kembali profil.</p>
                <a
                    href={routeToHash(DEFAULT_ROUTE)}
                    className="bg-accent text-bg inline-flex h-11 items-center rounded-lg px-6 font-mono text-sm font-semibold transition hover:brightness-110"
                >
                    GET {DEFAULT_ROUTE}
                </a>
            </div>
        </div>
    );
}
