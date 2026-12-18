/* eslint-disable @next/next/no-img-element */
import { NEWS } from '@/lib/content';
import SectionHeading from './SectionHeading';

export default function News() {
    const [lead, ...rest] = NEWS;

    return (
        <section id="noticias" className="mx-auto max-w-7xl px-6 py-20 md:py-24">
            <SectionHeading eyebrow="Vida paroquial" title="Notícias" />
            <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
                <article className="group flex flex-col overflow-hidden rounded-2xl border border-warm-border bg-white transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(19,45,87,0.10)]">
                    <div className="relative aspect-[16/9] overflow-hidden lg:grow">
                        <img
                            src={lead.image}
                            alt=""
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    </div>
                    <div className="p-7">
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
                <div className="flex flex-col gap-6">
                    {rest.map((n) => (
                        <article
                            key={n.title}
                            className="flex flex-1 items-center gap-5 rounded-2xl border border-warm-border bg-white p-4 transition-[border-color,box-shadow] duration-300 hover:border-navy hover:shadow-[0_12px_32px_rgba(19,45,87,0.08)]"
                        >
                            <img
                                src={n.image}
                                alt=""
                                className="h-28 w-24 shrink-0 rounded-xl object-cover sm:w-28"
                            />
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
