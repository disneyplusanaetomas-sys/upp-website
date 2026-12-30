import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    images: { unoptimized: true },
    // Página publicada antes de as três paróquias serem separadas
    redirects: () => [
        {
            source: '/paroquias/sao-miguel-santa-eufemia-rabacal',
            destination: '/#paroquias',
            permanent: false
        }
    ]
};

export default nextConfig;
