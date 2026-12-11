const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

export function formatMonth(value: string): string {
    const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(value);
    if (!match) return value;
    return `${MONTHS[Number(match[2]) - 1]} ${match[1]}`;
}

export function formatPeriod(start: string, end?: string): string {
    return `${formatMonth(start)} – ${end ? formatMonth(end) : "Sekarang"}`;
}
