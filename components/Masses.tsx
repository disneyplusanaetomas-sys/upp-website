'use client';

/* eslint-disable @next/next/no-img-element */
import { useState } from 'react';
import { CONTACT, DAY_NOTES, MASSES, PARISHES, WEEK_LABEL } from '@/lib/content';
import { formatDate } from '@/lib/dates';
import { useToday } from '@/lib/useToday';
import SectionHeading from './SectionHeading';

/** Escolhe-se a paróquia pela fotografia da igreja e as missas aparecem por baixo. */
export default function Masses() {
    const today = useToday();
    const [slug, setSlug] = useState<string | null>(null);

    const parish = PARISHES.find((p) => p.slug === slug);
    // Sem as missas dos dias que já passaram
    const masses = MASSES.filter(
        (m) => parish?.massPlaces.includes(m.place) && (!today || m.date >= today)
    ).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

    return (
        <section id="missas" className="bg-parchment">
            <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
                <SectionHeading eyebrow={WEEK_LABEL} title="Horários das missas" />

                <p className="-mt-4 mb-6 text-lg">Escolha a paróquia para ver as missas.</p>

                <div
                    role="group"
                    aria-label="Escolher a paróquia"
                    className="grid grid-cols-3 gap-2.5 lg:grid-cols-6 lg:gap-3"
                >
                    {PARISHES.map((p) => {
                        const active = p.slug === slug;
                        return (
                            <button
                                key={p.slug}
                                type="button"
                                aria-pressed={active}
                                onClick={() => setSlug(active ? null : p.slug)}
                                className={`group relative aspect-square cursor-pointer overflow-hidden rounded-xl bg-navy-dark text-left outline-offset-4 transition-shadow lg:aspect-[4/5] ${active ? 'ring-4 ring-gold ring-offset-4 ring-offset-parchment' : ''}`}
                            >
                                <img
                                    src={p.image}
                                    alt=""
                                    loading="lazy"
                                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                                />
                                <span className="absolute inset-0 bg-linear-to-b from-transparent from-35% to-navy-dark/95" />
                                <span className="absolute inset-x-2 bottom-2.5 font-heading text-base font-semibold leading-tight text-white sm:inset-x-3.5 sm:bottom-3.5 sm:text-xl">
                                    {p.name}
                                </span>
                            </button>
                        );
                    })}
                </div>

                <div aria-live="polite">
                    {parish && (
                        <div className="mt-7 rounded-2xl bg-white px-6 pb-4 pt-7 sm:px-9">
                            <h3 className="border-b-2 border-gold pb-4 font-heading text-2xl font-semibold text-navy-dark">
                                {parish.name}
                            </h3>
                            {masses.length === 0 && (
                                <p className="py-5 text-lg">
                                    Já não há missas marcadas nesta paróquia esta semana. Para saber
                                    mais, ligue{' '}
                                    <a
                                        href={CONTACT.phoneHref}
                                        className="whitespace-nowrap font-semibold text-navy underline"
                                    >
                                        {CONTACT.phone}
                                    </a>
                                    .
                                </p>
                            )}
                            <ul className="divide-y divide-warm-border">
                                {masses.map((m) => (
                                    <li
                                        key={m.date + m.time + m.place}
                                        className="grid grid-cols-[4.75rem_1fr] items-baseline gap-x-4 gap-y-1 py-4 md:grid-cols-[17rem_5rem_1fr]"
                                    >
                                        <div className="col-span-2 md:col-span-1">
                                            <p className="font-semibold first-letter:uppercase">
                                                {m.date === today && 'Hoje, '}
                                                {formatDate(m.date, {
                                                    weekday: 'long',
                                                    day: 'numeric',
                                                    month: 'long'
                                                })}
                                            </p>
                                            {DAY_NOTES[m.date] && (
                                                <p className="text-sm font-medium text-crimson">
                                                    {DAY_NOTES[m.date]}
                                                </p>
                                            )}
                                        </div>
                                        <span className="font-heading text-2xl font-bold lining-nums text-crimson">
                                            {m.time}
                                        </span>
                                        <div>
                                            <p className="text-lg font-semibold text-navy-dark">
                                                {m.place}
                                            </p>
                                            <p className="text-ink-muted">
                                                {[m.kind, m.note].filter(Boolean).join(' · ')}
                                            </p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
