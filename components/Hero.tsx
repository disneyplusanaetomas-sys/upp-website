/* eslint-disable @next/next/no-img-element */
import { ArrowRight } from 'lucide-react';
import { HERO } from '@/lib/content';
import TodayMasses from './TodayMasses';

export default function Hero() {
    return (
        <section
            id="topo"
            className="relative flex items-center overflow-hidden bg-navy-dark lg:min-h-[90svh]"
        >
            <img src={HERO.poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <video
                className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
                src={HERO.video}
                poster={HERO.poster}
                autoPlay
                loop
                muted
                playsInline
                aria-hidden="true"
            />
            <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(19,45,87,0.86)_0%,rgba(19,45,87,0.58)_55%,rgba(138,23,18,0.5)_100%)]" />
            <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-6 pb-20 pt-36 md:pb-28 lg:grid-cols-[1.4fr_1fr]">
                <div className="animate-fade-up lg:self-center">
                    <span className="inline-flex rounded-full bg-gold px-3 py-1 lg:hidden text-xs font-semibold uppercase tracking-wider text-navy-dark">
                        Unidade Pastoral de Penela
                    </span>
                    <h1 className="mt-6 lg:mt-0 font-heading text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[60px]">
                        Que este seja um
                        <br />
                        lugar para <span className="text-gold">TODOS</span>
                    </h1>
                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
                        Horários de missas, notícias e eventos das nossas comunidades, tudo num só
                        lugar.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <a
                            href="#missas"
                            className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-navy-dark transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.97]"
                        >
                            Ver horários de missas <ArrowRight className="h-4 w-4" />
                        </a>
                        <a
                            href="#eventos"
                            className="inline-flex items-center rounded-full border border-white/70 px-6 py-3 font-medium text-white transition-colors hover:bg-white/10"
                        >
                            Próximos eventos
                        </a>
                    </div>
                </div>
                <TodayMasses />
            </div>
        </section>
    );
}
