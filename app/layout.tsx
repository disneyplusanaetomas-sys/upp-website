import type { Metadata } from 'next';
import { DM_Sans, Playfair_Display } from 'next/font/google';
import './globals.css';

const dmSans = DM_Sans({ subsets: ['latin', 'latin-ext'], variable: '--font-dm-sans' });
const playfair = Playfair_Display({ subsets: ['latin', 'latin-ext'], variable: '--font-playfair' });

export const metadata: Metadata = {
    title: 'Unidade Pastoral de Penela',
    description:
        'Horários de missas, notícias e eventos das paróquias da Unidade Pastoral de Penela: Cumeeira, Espinhal, Podentes e São Miguel, Santa Eufémia e Rabaçal.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html
            lang="pt-PT"
            data-scroll-behavior="smooth"
            className={`${dmSans.variable} ${playfair.variable}`}
        >
            <body className="bg-sand font-sans text-ink antialiased">{children}</body>
        </html>
    );
}
