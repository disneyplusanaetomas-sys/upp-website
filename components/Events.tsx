'use client';

import { EVENTS } from '@/lib/content';
import { useToday } from '@/lib/useToday';
import EventCard from './EventCard';
import SectionHeading from './SectionHeading';

export default function Events() {
    const today = useToday();
    const events = EVENTS.map((event) => ({
        event,
        dates: event.dates.filter((d) => today === null || (d.endDate ?? d.date) >= today)
    }))
        .filter(({ dates }) => dates.length > 0)
        .sort((a, b) => a.dates[0].date.localeCompare(b.dates[0].date));

    return (
        <section id="eventos" className="mx-auto max-w-7xl px-6 pb-20 md:pb-24">
            <SectionHeading eyebrow="Agenda" title="Próximos eventos" />
            {events.length === 0 && (
                <p className="text-lg text-ink-muted">Ainda não há próximos eventos marcados.</p>
            )}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {events.map(({ event, dates }) => (
                    <EventCard key={event.title} event={event} dates={dates} today={today} />
                ))}
            </div>
        </section>
    );
}
