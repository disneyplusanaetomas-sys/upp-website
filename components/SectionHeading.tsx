type Props = { eyebrow: string; title: string; children?: React.ReactNode };

export default function SectionHeading({ eyebrow, title, children }: Props) {
    return (
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-crimson">
                    {eyebrow}
                </p>
                <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-navy-dark md:text-[40px]">
                    {title}
                </h2>
            </div>
            {children}
        </div>
    );
}
