import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import Link from 'next/link';
import { CONTACT, FACEBOOK, LINKS, NAV } from '@/lib/content';
import Logo from './Logo';
import Stripe from './Stripe';

const icon = 'mt-1 h-4 w-4 shrink-0 text-gold';
const link = 'transition-colors hover:text-gold';

export default function Footer() {
    return (
        <footer id="contactos" className="bg-navy-dark text-white">
            <Stripe className="h-1.5" />
            <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1.2fr_0.9fr_1.2fr]">
                <div>
                    <Logo size={104} />
                    <p className="mt-6 max-w-xs leading-relaxed text-white/75">
                        Unidade Pastoral de Penela: seis paróquias, uma só caminhada de fé,
                        esperança e caridade.
                    </p>
                </div>
                <div>
                    <h2 className="font-heading text-xl text-gold">Contactos úteis</h2>
                    <ul className="mt-5 space-y-4 text-white/85">
                        <li className="flex gap-3">
                            <Phone className={icon} />
                            <a href={CONTACT.phoneHref} className={link}>
                                {CONTACT.phone}
                            </a>
                        </li>
                        <li className="flex gap-3">
                            <Mail className={icon} />
                            <a href={`mailto:${CONTACT.email}`} className={link}>
                                {CONTACT.email}
                            </a>
                        </li>
                        <li className="flex gap-3">
                            <MapPin className={icon} />
                            {CONTACT.address}
                        </li>
                    </ul>
                </div>
                <div>
                    <h2 className="font-heading text-xl text-gold">Ligações</h2>
                    <ul className="mt-5 space-y-4 text-white/85">
                        {LINKS.map((l) => (
                            <li key={l.href}>
                                <a
                                    href={l.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className={`inline-flex gap-3 ${link}`}
                                >
                                    <ExternalLink aria-hidden className={icon} />
                                    {l.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h2 className="font-heading text-xl text-gold">Redes sociais</h2>
                    <ul className="mt-5 space-y-3 text-white/85">
                        {FACEBOOK.map((f) => (
                            <li key={f.href}>
                                <a
                                    href={f.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className={`group inline-flex items-center gap-3 ${link}`}
                                >
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-navy-dark transition-colors group-hover:bg-gold">
                                        <svg
                                            viewBox="0 0 24 24"
                                            fill="currentColor"
                                            role="img"
                                            aria-label="Facebook:"
                                            className="h-5 w-5"
                                        >
                                            <path d="M14 22v-8.5h2.9l.45-3.4H14V7.95c0-.98.28-1.65 1.7-1.65h1.8V3.25A24 24 0 0 0 14.87 3.1c-2.6 0-4.37 1.58-4.37 4.5v2.5H7.6v3.4h2.9V22z" />
                                        </svg>
                                    </span>
                                    {f.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className="border-t border-white/10">
                <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-sm text-white/70 md:flex-row md:items-center md:justify-between">
                    <span>© 2026 Unidade Pastoral de Penela</span>
                    <nav aria-label="Rodapé" className="flex flex-wrap gap-4">
                        {NAV.map((n) => (
                            <Link key={n.href} href={n.href} className={link}>
                                {n.label}
                            </Link>
                        ))}
                    </nav>
                </div>
            </div>
        </footer>
    );
}
