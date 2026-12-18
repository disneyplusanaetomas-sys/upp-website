/* eslint-disable @next/next/no-img-element */
import { Church, MapPin } from 'lucide-react';
import { ACCENTS, PARISHES } from '@/lib/content';
import SectionHeading from './SectionHeading';

export default function Parishes() {
    return (
        <section id="paroquias" className="mx-auto max-w-7xl px-6 py-20 md:py-24">
            <SectionHeading eyebrow="Comunidades" title="As nossas paróquias" />
            <div className="grid gap-6 md:grid-cols-2">
                {PARISHES.map((p, i) => (
                    <article
                        key={p.name}
                        className="group flex flex-col overflow-hidden rounded-2xl border border-warm-border bg-white transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(19,45,87,0.10)]"
                    >
                        <div className="relative aspect-[16/9] overflow-hidden">
                            <img
                                src={p.image}
                                alt=""
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <span
                                className={`absolute inset-x-0 bottom-0 h-1.5 ${ACCENTS[i % 3]}`}
                            />
                        </div>
                        <div className="p-7">
                            <h3 className="font-heading text-2xl font-semibold text-navy-dark">
                                {p.name}
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                                {p.description}
                            </p>
                            <ul className="mt-4 space-y-2 text-sm">
                                <li className="flex gap-2">
                                    <Church className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                                    {p.patron}
                                </li>
                                <li className="flex gap-2">
                                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                                    {p.places}
                                </li>
                            </ul>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
