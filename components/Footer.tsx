import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT, LINKS, NAV } from '@/lib/content';
import Logo from './Logo';
import Stripe from './Stripe';

const icon = 'mt-1 h-4 w-4 shrink-0 text-gold';
const link = 'transition-colors hover:text-gold';

export default function Footer() {
    return (
        <footer id="contactos" className="bg-navy-dark text-white">
            <Stripe className="h-1.5" />
            <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
                <div>
                    <Logo size={104} />
                    <p className="mt-6 max-w-xs leading-relaxed text-white/75">
                        Unidade Pastoral de Penela: quatro paróquias, uma só caminhada de fé,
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
                    <h2 className="font-heading text-xl text-gold">Atendimento</h2>
                    <ul className="mt-5 space-y-3 text-white/85">
                        {CONTACT.hours.map((h) => (
                            <li key={h} className="flex gap-3">
                                <Clock className={icon} />
                                {h}
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h2 className="font-heading text-xl text-gold">Ligações</h2>
                    <ul className="mt-5 space-y-3 text-white/85">
                        {LINKS.map((l) => (
                            <li key={l.href}>
                                <a
                                    href={l.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className={`inline-flex items-center gap-2 ${link}`}
                                >
                                    {l.label} <ExternalLink className="h-3.5 w-3.5" />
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
                            <a key={n.href} href={n.href} className={link}>
                                {n.label}
                            </a>
                        ))}
                    </nav>
                </div>
            </div>
        </footer>
    );
}
