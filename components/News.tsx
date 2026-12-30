/* eslint-disable @next/next/no-img-element */
import { card, zoom } from '@/lib/cardStyles';
import { NEWS } from '@/lib/content';
import NightMessage from './NightMessage';
import SectionHeading from './SectionHeading';

export default function News() {
    const [lead, ...rest] = NEWS;

    return (
        <section id="noticias" className="mx-auto max-w-7xl px-6 py-20 md:py-24">
            <SectionHeading eyebrow="Vida paroquial" title="Notícias" />
            <div className="grid gap-6">
                {lead.message ? (
                    <NightMessage date={lead.date} title={lead.title} {...lead.message} />
                ) : (
                    <article className={`${card} relative grid overflow-hidden lg:grid-cols-2`}>
                        <div className="relative aspect-[16/9] overflow-hidden lg:aspect-auto lg:min-h-96">
                            <img src={lead.image} alt="" className={`absolute inset-0 ${zoom}`} />
                        </div>
                        <div className="p-7 lg:p-10">
                            <div className="flex flex-wrap items-center gap-3 text-sm">
                                <span className="rounded-full bg-crimson/10 px-3 py-1 font-medium text-crimson">
                                    {lead.category}
                                </span>
                                <span className="text-ink-muted">{lead.date}</span>
                            </div>
                            <h3 className="mt-4 font-heading text-2xl font-semibold text-navy-dark md:text-3xl">
                                {lead.title}
                            </h3>
                            <p className="mt-3 leading-relaxed text-ink-muted">{lead.summary}</p>
                        </div>
                    </article>
                )}
                <div className={`grid gap-6 ${rest.length > 1 ? 'md:grid-cols-2' : ''}`}>
                    {rest.map((n) => (
                        <article
                            key={n.title}
                            className={`${card} relative flex items-center gap-5 p-4`}
                        >
                            <div className="h-28 w-24 shrink-0 overflow-hidden rounded-xl sm:w-28">
                                <img src={n.image} alt="" className={zoom} />
                            </div>
                            <div>
                                <div className="flex flex-wrap items-center gap-2 text-xs">
                                    <span className="rounded-full bg-navy/10 px-2.5 py-0.5 font-medium text-navy">
                                        {n.category}
                                    </span>
                                    <span className="text-ink-muted">{n.date}</span>
                                </div>
                                <h3 className="mt-2 font-heading text-lg font-semibold leading-snug text-navy-dark">
                                    {n.title}
                                </h3>
                                <p className="mt-1 text-sm text-ink-muted">{n.summary}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
