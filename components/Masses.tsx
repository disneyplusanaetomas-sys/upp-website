'use client';

import { useState } from 'react';
import { CONTACT, DAY_NOTES, MASSES, PARISHES, WEEK_LABEL } from '@/lib/content';
import { formatDate } from '@/lib/dates';
import { useToday } from '@/lib/useToday';
import SectionHeading from './SectionHeading';

const DAYS = [...new Set(MASSES.map((m) => m.date))].sort();

const dayOfWeek = (iso: string) => new Date(`${iso}T12:00:00Z`).getUTCDay();
const daysBetween = (a: string, b: string) => (Date.parse(b) - Date.parse(a)) / 86_400_000;

/** Sábado e domingo mais próximos, sem os dias que já passaram */
function nextWeekend(today: string | null) {
    const days = DAYS.filter((d) => [0, 6].includes(dayOfWeek(d)) && (!today || d >= today));
    return days.filter((d) => daysBetween(days[0], d) <= 1);
}

export default function Masses() {
    const today = useToday();
    const [parish, setParish] = useState<string | null>(null);
    const [wholeWeek, setWholeWeek] = useState(false);

    const places = PARISHES.find((p) => p.slug === parish)?.massPlaces;
    const days = (wholeWeek ? DAYS : nextWeekend(today))
        .map((date) => ({
            date,
            masses: MASSES.filter((m) => m.date === date && (!places || places.includes(m.place)))
        }))
        .filter((d) => d.masses.length > 0);

    return (
        <section id="missas" className="bg-parchment">
            <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
                <SectionHeading
                    eyebrow={WEEK_LABEL}
                    title={wholeWeek ? 'Missas desta semana' : 'Missas deste fim de semana'}
                />

                <div role="group" aria-label="Escolher a paróquia" className="flex flex-wrap gap-2">
                    {[{ slug: null, name: 'Todas' }, ...PARISHES].map((p) => (
                        <button
                            key={p.name}
                            type="button"
                            aria-pressed={parish === p.slug}
                            onClick={() => setParish(p.slug)}
                            className={`min-h-11 cursor-pointer rounded-full border px-5 py-2 text-left font-semibold transition-colors ${parish === p.slug ? 'border-navy-dark bg-navy-dark text-white' : 'border-[#d8cdb9] bg-white text-navy-dark hover:border-navy-dark'}`}
                        >
                            {p.name}
                        </button>
                    ))}
                </div>

                <div className="mt-8 grid items-start gap-6 lg:grid-cols-2" aria-live="polite">
                    {days.length === 0 && (
                        <p className="rounded-2xl bg-white p-8 text-lg lg:col-span-2">
                            Não há missas marcadas {parish ? 'nesta paróquia ' : ''}
                            {wholeWeek ? 'nesta semana' : 'neste fim de semana'}. Para saber mais,
                            ligue{' '}
                            <a
                                href={CONTACT.phoneHref}
                                className="whitespace-nowrap font-semibold text-navy underline"
                            >
                                {CONTACT.phone}
                            </a>
                            .
                        </p>
                    )}
                    {days.map(({ date, masses }) => (
                        <section key={date} className="rounded-2xl bg-white px-6 pb-4 pt-7 sm:px-8">
                            <h3 className="flex items-baseline justify-between gap-3 border-b-2 border-gold pb-4 font-heading text-2xl font-semibold text-navy-dark">
                                <span className="lining-nums first-letter:uppercase">
                                    {formatDate(date, {
                                        weekday: 'long',
                                        day: 'numeric',
                                        month: 'long'
                                    })}
                                </span>
                                {date === today && (
                                    <span className="font-sans text-base text-crimson">Hoje</span>
                                )}
                            </h3>
                            {DAY_NOTES[date] && (
                                <p className="pt-4 font-semibold text-crimson">{DAY_NOTES[date]}</p>
                            )}
                            <ul>
                                {masses.map((m) => (
                                    <li
                                        key={m.time + m.place}
                                        className="grid grid-cols-[4.75rem_1fr] items-baseline gap-4 py-3.5"
                                    >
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
                        </section>
                    ))}
                </div>

                <div className="mt-8 text-center">
                    <button
                        type="button"
                        onClick={() => setWholeWeek(!wholeWeek)}
                        className="min-h-12 cursor-pointer rounded-full bg-navy-dark px-7 py-2.5 font-semibold text-white transition-colors hover:bg-navy"
                    >
                        {wholeWeek ? 'Ver só o fim de semana' : 'Ver a semana toda'}
                    </button>
                </div>
            </div>
        </section>
    );
}
