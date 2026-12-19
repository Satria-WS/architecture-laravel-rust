type ClassValue = string | false | null | undefined | Record<string, boolean | null | undefined>;

export function cn(...inputs: ClassValue[]): string {
    return inputs
        .flatMap((input) => {
            if (typeof input === 'string') {
                return input;
            }

            if (input && typeof input === 'object') {
                return Object.entries(input)
                    .filter(([, enabled]) => enabled)
                    .map(([className]) => className);
            }

            return [];
        })
        .join(' ')
        .trim();
}

export function formatDate(value: string): string {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return value;
    }

    return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
    }).format(date);
}

export function formatStatus(status: string): string {
    if (!status) {
        return '';
    }

    return status.charAt(0).toUpperCase() + status.slice(1);
}
