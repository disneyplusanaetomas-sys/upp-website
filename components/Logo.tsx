import Image from 'next/image';

export default function Logo({ size }: { size: number }) {
    return (
        <Image
            src="/logo-redondo.png"
            alt="Logo da Unidade Pastoral de Penela"
            width={size}
            height={size}
            className="shrink-0 rounded-full bg-white ring-2 ring-gold"
        />
    );
}
