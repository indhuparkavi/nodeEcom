export function classNames(...parts: Array<string | false | null | undefined>) {
    return parts.filter(Boolean).join(' ');
}

export function formatDate(value?: string) {
    if (!value) return '—';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString();
}

export function prettyStatus(value?: string) {
    return value || 'Pending';
}
