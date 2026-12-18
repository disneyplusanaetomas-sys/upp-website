'use client';

import { MapPin } from 'lucide-react';
import { useState } from 'react';
import { MASSES, WEEK_LABEL } from '@/lib/content';
import { formatDate } from '@/lib/dates';
import { useToday } from '@/lib/useToday';
import SectionHeading from './SectionHeading';

const DAYS = [...new Set(MASSES.map((m) => m.date))];

const weekday = (iso: string) => formatDate(iso, { weekday: 'long' });
const shortWeekday = (iso: string) => weekday(iso).slice(0, 3);

export default function Masses() {
    const today = useToday();
    const [chosen, setChosen] = useState<string | null>(null);

    // Abre no dia de hoje ou, se não houver celebrações, no dia seguinte que as tenha.
    const day = chosen ?? DAYS.find((d) => today && d >= today) ?? DAYS[DAYS.length - 1];
    const masses = MASSES.filter((m) => m.date === day);

    return (
        <section id="missas" className="bg-parchment">
            <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
                <SectionHeading eyebrow={WEEK_LABEL} title="Horários de missas" />

                <div className="overflow-hidden rounded-2xl bg-white shadow-[0_16px_40px_rgba(19,45,87,0.08)] lg:grid lg:grid-cols-[300px_1fr]">
                    <div
                        role="group"
                        aria-label="Escolher o dia"
                        className="grid grid-cols-5 gap-1 bg-navy-dark p-2 lg:flex lg:flex-col lg:p-4"
                    >
                        {DAYS.map((d) => {
                            const active = d === day;
                            return (
                                <button
                                    key={d}
                                    type="button"
                                    aria-pressed={active}
                                    aria-label={formatDate(d, {
                                        weekday: 'long',
                                        day: 'numeric',
                                        month: 'long'
                                    })}
                                    onClick={() => setChosen(d)}
                                    className={`flex flex-col items-center rounded-xl px-1 py-3 transition-colors lg:flex-1 lg:flex-row lg:gap-4 lg:px-5 ${active ? 'bg-gold text-navy-dark' : 'text-white hover:bg-white/10'}`}
                                >
                                    <span className="text-xs capitalize lg:hidden">
                                        {shortWeekday(d)}
                                    </span>
                                    <span className="font-heading text-2xl font-semibold lg:w-10 lg:text-left lg:text-3xl">
                                        {Number(d.slice(8))}
                                    </span>
                                    <span className="hidden font-medium first-letter:uppercase lg:block">
                                        {weekday(d)}
                                    </span>
                                    {d === today && (
                                        <span
                                            className={`text-[11px] font-semibold lg:ml-auto lg:text-sm ${active ? '' : 'text-gold'}`}
                                        >
                                            Hoje
                                        </span>
                                    )}
                                </button>
                            );
                        })}
                    </div>

                    {/* Altura fixa no computador para a página não saltar ao mudar de dia */}
                    <div className="p-6 md:p-10 lg:min-h-[600px]" aria-live="polite">
                        <h3 className="font-heading text-2xl font-semibold text-navy-dark first-letter:uppercase">
                            {formatDate(day, { weekday: 'long', day: 'numeric', month: 'long' })}
                        </h3>
                        <ul className="mt-4 divide-y divide-warm-border">
                            {masses.map((m) => (
                                <li
                                    key={m.time + m.place}
                                    className="grid grid-cols-[5rem_1fr] items-baseline gap-x-4 py-4 md:grid-cols-[7rem_1fr_auto]"
                                >
                                    <span className="font-heading text-2xl font-semibold text-crimson md:text-3xl">
                                        {m.time}
                                    </span>
                                    <div>
                                        <p className="flex gap-2 text-lg font-semibold text-navy-dark">
                                            <MapPin className="mt-1.5 h-4 w-4 shrink-0 text-ink-muted" />
                                            {m.place}
                                        </p>
                                        {m.note && (
                                            <p className="pl-6 text-sm text-ink-muted">{m.note}</p>
                                        )}
                                    </div>
                                    <span className="col-start-2 pl-6 text-sm text-ink-muted md:col-start-3 md:pl-0">
                                        {m.kind}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
