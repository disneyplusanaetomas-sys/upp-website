/* eslint-disable @next/next/no-img-element */
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { PARISHES } from '@/lib/content';

type Props = { params: Promise<{ slug: string }> };

const heading = 'font-heading text-3xl font-semibold tracking-tight text-navy-dark md:text-4xl';

export const dynamicParams = false;
export const generateStaticParams = () => PARISHES.map(({ slug }) => ({ slug }));

const findParish = async (params: Props['params']) => {
    const { slug } = await params;
    return PARISHES.find((p) => p.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { name, description } = await findParish(params);
    return {
        title: `${name} | Unidade Pastoral de Penela`,
        description: `${description} História, festas, povoações e capelas.`
    };
}

export default async function ParishPage({ params }: Props) {
    const parish = await findParish(params);

    return (
        <>
            <Header />
            <main>
                <section id="topo" className="bg-navy-dark text-white">
                    <div className="mx-auto max-w-7xl px-6 pb-14 pt-32 md:pb-16">
                        <Link
                            href="/#paroquias"
                            className="inline-flex items-center gap-2 py-2 font-semibold hover:text-gold"
                        >
                            <ArrowLeft className="h-4 w-4" /> As nossas paróquias
                        </Link>
                        <h1 className="mt-2 text-balance font-heading text-4xl font-bold leading-[1.15] tracking-tight md:text-[56px]">
                            {parish.name}
                        </h1>
                        <p className="mt-4 text-xl text-gold">{parish.patron}</p>
                    </div>
                </section>

                <div className="bg-white">
                    <div className="mx-auto max-w-7xl space-y-16 px-6 py-14 md:space-y-20 md:py-24">
                        <section
                            aria-labelledby="igreja"
                            className="grid items-start gap-x-16 gap-y-7 lg:grid-cols-2"
                        >
                            <img
                                src={parish.image}
                                alt={parish.church}
                                className="aspect-3/2 w-full rounded-2xl object-cover lg:sticky lg:top-28"
                            />
                            <div>
                                <h2 id="igreja" className={heading}>
                                    {parish.church}
                                </h2>
                                <div className="mt-4 space-y-4 hyphens-auto text-justify text-lg leading-relaxed">
                                    {parish.history.map((text) => (
                                        <p key={text}>{text}</p>
                                    ))}
                                </div>
                            </div>
                        </section>
                        {parish.feasts.length > 0 && (
                            <section aria-labelledby="festas">
                                <h2 id="festas" className={heading}>
                                    Festas e devoções
                                </h2>
                                <ul className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
                                    {parish.feasts.map((f) => (
                                        <li
                                            key={f.name}
                                            className="border-t border-warm-border pt-4"
                                        >
                                            <p className="font-semibold text-crimson">{f.when}</p>
                                            <h3 className="mt-1 font-heading text-xl font-semibold text-navy-dark">
                                                {f.name}
                                            </h3>
                                            {f.detail && (
                                                <p className="mt-1 text-ink-muted">{f.detail}</p>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        )}
                        <div className="flex justify-end">
                            <Link
                                href="/#missas"
                                className="inline-flex rounded-full bg-gold px-6 py-3 font-semibold text-navy-dark"
                            >
                                Ver todos os horários
                            </Link>
                        </div>
                    </div>
                </div>

                <section aria-labelledby="povoacoes" className="bg-parchment">
                    <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">
                        <h2 id="povoacoes" className={heading}>
                            Povoações e capelas
                        </h2>
                        <ul className="mt-8 grid grid-cols-2 gap-x-8 gap-y-5 md:grid-cols-3 lg:grid-cols-4">
                            {parish.places.map((p) => (
                                <li key={p.name}>
                                    <p className="text-lg font-semibold text-navy-dark">{p.name}</p>
                                    {p.chapels?.map((chapel) => (
                                        <p
                                            key={chapel}
                                            className="mt-1 leading-snug text-ink-muted"
                                        >
                                            {chapel}
                                        </p>
                                    ))}
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <nav
                    aria-labelledby="outras-paroquias"
                    className="mx-auto max-w-7xl px-6 py-14 md:py-20"
                >
                    <h2
                        id="outras-paroquias"
                        className="font-heading text-2xl font-semibold text-navy-dark"
                    >
                        Outras paróquias
                    </h2>
                    <ul className="mt-5 grid gap-4 md:grid-cols-3 lg:grid-cols-5">
                        {PARISHES.filter((p) => p.slug !== parish.slug).map((p) => (
                            <li key={p.slug}>
                                <Link
                                    href={`/paroquias/${p.slug}`}
                                    className="flex h-full items-center justify-between gap-4 rounded-2xl border border-warm-border bg-white px-6 py-5 font-semibold text-navy-dark transition-colors hover:border-navy-dark"
                                >
                                    {p.name} <ArrowRight className="h-5 w-5 shrink-0" />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </main>
            <Footer />
        </>
    );
}
