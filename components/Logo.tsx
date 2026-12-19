import Image from 'next/image';

// Um terço de cada cor do logo. O vermelho e o azul são mais claros para se verem no fundo escuro.
const RING = 'conic-gradient(from 180deg, #c8322b 0 33.33%, var(--color-gold) 0 66.66%, #4a86d4 0)';

export default function Logo({ size }: { size: number }) {
    return (
        <span className="inline-flex shrink-0 rounded-full p-1" style={{ background: RING }}>
            <Image
                src="/logo-redondo.png"
                alt="Logo da Unidade Pastoral de Penela"
                width={size}
                height={size}
                className="rounded-full bg-white"
            />
        </span>
    );
}
