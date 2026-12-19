/* eslint-disable @next/next/no-img-element */
'use client';

import { X } from 'lucide-react';
import { useRef } from 'react';
import { card, zoom } from '@/lib/cardStyles';
import type { ParishEvent } from '@/lib/content';
import { formatDate } from '@/lib/dates';

type EventDate = ParishEvent['dates'][number];
type Props = { event: ParishEvent; dates: EventDate[]; today: string | null };

const day = (iso: string) => Number(iso.slice(8));
const month = (iso: string) => formatDate(iso, { month: 'short' }).replace('.', '');

function dateLabel({ date, endDate }: EventDate, today: string | null) {
    if (endDate) return `${day(date)} e ${day(endDate)} ${month(endDate)}`;
    return date === today ? 'Hoje' : `${day(date)} ${month(date)}`;
}

export default function EventCard({ event, dates, today }: Props) {
    const dialog = useRef<HTMLDialogElement>(null);
    const [next, ...later] = dates;
    const frame = 'relative aspect-[4/5] w-full overflow-hidden rounded-t-2xl';

    return (
        <article className={`${card} relative flex flex-col`}>
            {event.poster ? (
                <div className={frame}>
                    {/* O cartaz vê-se inteiro; o fundo desfocado preenche o que sobrar dos lados */}
                    <img
                        src={event.image}
                        alt=""
                        loading="lazy"
                        className="absolute inset-0 h-full w-full scale-110 object-cover blur-lg"
                    />
                    <img
                        src={event.image}
                        alt=""
                        loading="lazy"
                        className="relative h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                </div>
            ) : (
                <div className={frame}>
                    <img src={event.image} alt="" loading="lazy" className={zoom} />
                </div>
            )}

            <div className="p-4 pb-5">
                <h3 className="text-balance font-heading text-lg font-bold leading-snug text-navy-dark">
                    {event.poster ? (
                        <button
                            type="button"
                            aria-haspopup="dialog"
                            onClick={() => dialog.current?.showModal()}
                            className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-2xl"
                        >
                            {event.title}
                        </button>
                    ) : (
                        event.title
                    )}
                </h3>
                <p className="mt-1 text-pretty text-ink-muted">{next.place}</p>
                <p className="mt-2 whitespace-nowrap text-lg font-bold text-crimson">
                    {dateLabel(next, today)}
                    {next.time && (
                        <>
                            <span className="font-normal text-ink-muted"> | </span>
                            {next.time}
                        </>
                    )}
                </p>
                {later.length > 0 && (
                    <ul className="mt-2 text-ink-muted">
                        {later.map((d) => (
                            <li key={d.date} className="whitespace-nowrap">
                                {dateLabel(d, today)} · {d.place}
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {event.poster && (
                <dialog
                    ref={dialog}
                    aria-label={`Cartaz: ${event.title}`}
                    onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
                    className="m-auto max-h-none max-w-none bg-transparent backdrop:bg-navy-dark/85"
                >
                    <img
                        src={event.image}
                        alt={`Cartaz: ${event.title}. ${event.summary}`}
                        loading="lazy"
                        className="max-h-[92svh] max-w-[92vw] rounded-xl"
                    />
                    <button
                        type="button"
                        aria-label="Fechar o cartaz"
                        onClick={() => dialog.current?.close()}
                        className="absolute right-3 top-3 flex h-12 w-12 items-center justify-center rounded-full bg-white text-navy-dark"
                    >
                        <X className="h-6 w-6" />
                    </button>
                </dialog>
            )}
        </article>
    );
}
