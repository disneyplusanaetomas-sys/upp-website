import { CalendarDays, MapPin } from 'lucide-react';
import { EVENTS } from '@/lib/content';
import { formatDate, longDate } from '@/lib/dates';
import SectionHeading from './SectionHeading';

const BORDERS = ['border-crimson', 'border-gold', 'border-navy'];

export default function Events() {
    return (
        <section id="eventos" className="mx-auto max-w-7xl px-6 pb-20 md:pb-24">
            <SectionHeading eyebrow="Agenda" title="Próximos eventos" />
            <div className="divide-y divide-warm-border overflow-hidden rounded-2xl border border-warm-border bg-white">
                {EVENTS.map((e, i) => (
                    <article
                        key={e.title}
                        className="flex flex-col gap-5 p-6 transition-colors hover:bg-sand sm:flex-row sm:items-center"
                    >
                        <div
                            className={`flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-xl border-2 ${BORDERS[i % 3]}`}
                        >
                            <span className="font-heading text-3xl font-bold leading-none text-navy-dark">
                                {Number(e.date.slice(8))}
                            </span>
                            <span className="mt-1 text-xs font-medium uppercase tracking-wider text-crimson">
                                {formatDate(e.date, { month: 'short' }).replace('.', '')}
                            </span>
                        </div>
                        <div className="flex-1">
                            <h3 className="font-heading text-xl font-semibold text-navy-dark">
                                {e.title}
                            </h3>
                            <p className="mt-1 text-ink-muted">{e.summary}</p>
                        </div>
                        <div className="space-y-1 text-sm sm:w-64">
                            <p className="flex items-center gap-2">
                                <CalendarDays className="h-4 w-4 shrink-0 text-crimson" />
                                {longDate(e.date)} · {e.time}
                            </p>
                            <p className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 shrink-0 text-crimson" />
                                {e.place}
                            </p>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
