'use client';

import { Menu, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { NAV } from '@/lib/content';

export default function Header() {
    const [open, setOpen] = useState(false);

    return (
        <header className="fixed inset-x-0 top-4 z-40 px-4">
            <div className="mx-auto max-w-6xl rounded-[32px] border border-white/60 bg-white/90 shadow-[0_8px_32px_rgba(19,45,87,0.14)] backdrop-blur-xl">
                <div className="flex items-center justify-between gap-4 min-h-14 py-1.5 pl-5 pr-2 sm:pl-7 lg:pr-5">
                    <Link
                        href="/#topo"
                        aria-label="Unidade Pastoral de Penela"
                        className="flex items-center gap-3 rounded-full"
                        onClick={() => setOpen(false)}
                    >
                        <Image
                            src="/logo-horizontal.png?v=2"
                            alt=""
                            width={481}
                            height={181}
                            className="h-10 w-auto"
                        />
                        <span className="hidden border-l border-warm-border pl-3 leading-tight sm:block">
                            <span className="block font-heading text-lg font-semibold text-navy-dark">
                                Unidade Pastoral de Penela
                            </span>
                            <span className="block text-xs uppercase tracking-wider text-ink-muted">
                                Comunidade em caminho
                            </span>
                        </span>
                    </Link>
                    <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
                        {NAV.map((n) => (
                            <Link
                                key={n.href}
                                href={n.href}
                                className="rounded-full px-3 py-2 text-[15px] font-medium text-ink-muted transition-colors hover:bg-parchment hover:text-navy-dark"
                            >
                                {n.label}
                            </Link>
                        ))}
                    </nav>

                    <button
                        type="button"
                        aria-label={open ? 'Fechar menu' : 'Abrir menu'}
                        aria-expanded={open}
                        onClick={() => setOpen(!open)}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full text-navy-dark transition-colors hover:bg-parchment lg:hidden"
                    >
                        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
                {open && (
                    <nav
                        aria-label="Principal"
                        className="border-t border-warm-border px-6 py-3 lg:hidden"
                    >
                        {NAV.map((n) => (
                            <Link
                                key={n.href}
                                href={n.href}
                                onClick={() => setOpen(false)}
                                className="block py-3 font-heading text-xl text-navy-dark"
                            >
                                {n.label}
                            </Link>
                        ))}
                    </nav>
                )}
            </div>
        </header>
    );
}
