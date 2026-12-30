type Props = { date: string; title: string; text: string[]; author: string };

const STARS = Array.from({ length: 60 }, (_, i) => ({
    cx: (i * 197 + 31) % 1240,
    cy: (i * 83 + 17) % 470,
    r: i % 7 ? 1.3 : 2.4,
    opacity: 0.3 + (i % 5) * 0.12
}));
const RAYS = Array.from({ length: 24 }, (_, i) => i);

/** Mensagem sobre a noite de Belém. */
export default function NightMessage({ date, title, text, author }: Props) {
    return (
        <article className="relative overflow-hidden rounded-2xl bg-linear-to-b from-[#0a1a3a] via-[#17396c] via-70% to-[#2b578f] text-[#f3f6fc]">
            <svg
                aria-hidden
                viewBox="0 0 1240 470"
                preserveAspectRatio="xMidYMin slice"
                className="absolute left-0 top-0 h-72 w-full lg:h-full lg:w-2/5"
                fill="#fff"
            >
                {STARS.map((s) => (
                    <circle key={s.cx} {...s} />
                ))}
            </svg>
            <svg
                aria-hidden
                viewBox="0 0 1240 210"
                preserveAspectRatio="xMidYMax slice"
                className="absolute inset-x-0 bottom-0 h-20 w-full lg:h-24"
            >
                <path
                    d="M0 95C160 40 300 90 440 66s250-42 400 0 270 20 400-12v156H0Z"
                    fill="#1d3f74"
                />
                <path
                    d="M0 150c200-60 330-22 470-50 60-12 90-34 150-34s96 22 150 34c150 30 290-8 470 50v60H0Z"
                    fill="#0d2146"
                />
            </svg>
            <div className="relative grid items-center gap-x-12 px-6 pb-20 pt-6 sm:px-10 lg:grid-cols-[2fr_3fr] lg:px-14 lg:pb-20 lg:pt-8">
                <div className="text-center">
                    <svg
                        aria-hidden
                        viewBox="-180 -180 360 360"
                        className="mx-auto h-36 w-36 lg:h-40 lg:w-40"
                    >
                        <radialGradient id="brilho">
                            <stop offset="0" stopColor="#ffeeb0" stopOpacity="0.7" />
                            <stop offset="1" stopColor="#ffeeb0" stopOpacity="0" />
                        </radialGradient>
                        <circle r="180" fill="url(#brilho)" />
                        <g fill="#f6d860" opacity="0.28">
                            {RAYS.map((i) => (
                                <path
                                    key={i}
                                    d={i % 2 ? 'M0 0L-3-105H3Z' : 'M0 0L-6-175H6Z'}
                                    transform={`rotate(${i * 15})`}
                                />
                            ))}
                        </g>
                        <path d="M0-86 11-11 62 0 11 11 0 118-11 11-62 0-11-11Z" fill="#ffe99a" />
                    </svg>
                    <p className="mt-2 text-sm text-white/80">{date}</p>
                    <h3 className="mt-2 text-balance font-heading text-3xl font-bold leading-tight text-gold lg:text-4xl">
                        {title}
                    </h3>
                </div>
                <div className="mt-6 space-y-3 leading-relaxed lg:mt-0">
                    {text.map((t) => (
                        <p key={t}>{t}</p>
                    ))}
                    <p className="pt-1 text-right font-heading text-xl font-semibold italic text-gold">
                        {author}
                    </p>
                </div>
            </div>
        </article>
    );
}
