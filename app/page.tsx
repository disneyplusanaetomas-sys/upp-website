import Events from '@/components/Events';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Masses from '@/components/Masses';
import News from '@/components/News';
import Parishes from '@/components/Parishes';

export default function Home() {
    return (
        <>
            <Header />
            <main>
                <Hero />
                <News />
                <Masses />
                <Parishes />
                <Events />
            </main>
            <Footer />
        </>
    );
}
