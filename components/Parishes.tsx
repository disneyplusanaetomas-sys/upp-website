/* eslint-disable @next/next/no-img-element */
import { ArrowRight, Church } from 'lucide-react';
import Link from 'next/link';
import { card, zoom } from '@/lib/cardStyles';
import { ACCENTS, PARISHES } from '@/lib/content';
import SectionHeading from './SectionHeading';

export default function Parishes() {
    return (
        <section id="paroquias" className="mx-auto max-w-7xl px-6 py-20 md:py-24">
            <SectionHeading eyebrow="Comunidades" title="As nossas paróquias" />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {PARISHES.map((p, i) => (
                    <Link
                        key={p.slug}
                        href={`/paroquias/${p.slug}`}
                        className={`${card} relative flex flex-col overflow-hidden`}
                    >
                        <div className="relative aspect-[16/9] overflow-hidden">
                            <img
                                src={p.image}
                                alt=""
                                loading="lazy"
                                className={zoom}
                                style={{ objectPosition: p.cardFocus }}
                            />
                            <span
                                className={`absolute inset-x-0 bottom-0 h-1.5 ${ACCENTS[i % 3]}`}
                            />
                        </div>
                        <div className="flex grow flex-col p-7">
                            <h3 className="font-heading text-2xl font-semibold text-navy-dark">
                                {p.name}
                            </h3>
                            <p className="mt-2 leading-relaxed text-ink-muted">{p.description}</p>
                            <p className="mt-4 flex gap-2">
                                <Church className="mt-1 h-4 w-4 shrink-0 text-crimson" />
                                {p.patron}
                            </p>
                            <span className="mt-auto flex items-center justify-end gap-2 pt-6 font-semibold text-navy-dark">
                                Conhecer a paróquia
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}
