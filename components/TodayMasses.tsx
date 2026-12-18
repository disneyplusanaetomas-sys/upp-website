'use client';

import { MASSES } from '@/lib/content';
import { longDate } from '@/lib/dates';
import { useToday } from '@/lib/useToday';

export default function TodayMasses() {
    const today = useToday();
    const masses = MASSES.filter((m) => m.date === today);

    return (
        <div className="min-h-40 animate-fade-up rounded-2xl border border-white/20 bg-white/10 p-6 text-white backdrop-blur-xl [animation-delay:150ms]">
            <p className="text-xs font-medium uppercase tracking-wider text-gold">
                Celebrações de hoje{today && ` · ${longDate(today)}`}
            </p>
            {masses.length > 0 && (
                <ul className="mt-4 divide-y divide-white/15">
                    {masses.map((m) => (
                        <li
                            key={m.time + m.place}
                            className="flex items-center justify-between gap-4 py-3"
                        >
                            <span className="text-white/90">{m.place}</span>
                            <span className="font-heading text-2xl font-semibold text-gold">
                                {m.time}
                            </span>
                        </li>
                    ))}
                </ul>
            )}
            {today && masses.length === 0 && (
                <p className="mt-4 text-white/90">
                    Não há celebrações indicadas para hoje.{' '}
                    <a href="#missas" className="underline underline-offset-4 hover:text-gold">
                        Ver todos os horários
                    </a>
                </p>
            )}
        </div>
    );
}
