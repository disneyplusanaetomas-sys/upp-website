export const formatDate = (iso: string, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat('pt-PT', { ...options, timeZone: 'UTC' }).format(
        new Date(`${iso}T12:00:00Z`)
    );

export const longDate = (iso: string) =>
    formatDate(iso, { day: 'numeric', month: 'long', year: 'numeric' });
