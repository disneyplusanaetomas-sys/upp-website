// Todo o conteúdo do site está neste ficheiro.
// As fotografias são provisórias (Unsplash / Pexels) e não mostram as igrejas da UPP.

const unsplash = (id: string, w = 940) =>
    `https://images.unsplash.com/${id}?crop=entropy&cs=srgb&fm=jpg&q=80&w=${w}`;
const pexels = (id: string) =>
    `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&h=650&w=940`;

export const HERO = {
    video: 'https://assets.mixkit.co/videos/22707/22707-720.mp4',
    poster: unsplash('photo-1519677053485-abaa6744a08c', 1600)
};

export const NAV = [
    { label: 'Notícias', href: '#noticias' },
    { label: 'Missas', href: '#missas' },
    { label: 'Paróquias', href: '#paroquias' },
    { label: 'Eventos', href: '#eventos' },
    { label: 'Contactos', href: '#contactos' }
];

export const CONTACT = {
    phone: '925 634 632',
    phoneHref: 'tel:+351925634632',
    email: 'uppenela@gmail.com',
    address: 'Rua do Sol, n.º 6, 3230-253 Penela',
    hours: ['Quinta-feira: 10h30 – 12h00', 'Sábado: 09h30 – 10h30']
};

export const LINKS = [
    { label: 'Diocese de Coimbra', href: 'https://www.diocesedecoimbra.pt' },
    { label: 'Vaticano', href: 'https://www.vatican.va' },
    { label: 'Liturgia diária', href: 'https://www.liturgia.pt' }
];

export const ACCENTS = ['bg-crimson text-white', 'bg-gold text-navy-dark', 'bg-navy text-white'];

const SANTA_EUFEMIA = 'Igreja de Santa Eufémia, Penela';

export const NEWS = [
    {
        category: 'Celebrações',
        date: '20 de dezembro de 2026',
        title: 'Bênção das Grávidas no 4.º Domingo do Advento',
        summary:
            'A bênção realiza-se na Eucaristia das 12h00, na Igreja de Santa Eufémia, em Penela.',
        image: unsplash('photo-1438032005730-c779502df39b')
    },
    {
        category: 'Festas',
        date: '20 de dezembro de 2026',
        title: 'Festa de Nossa Senhora do Ó',
        summary: 'Eucaristia às 15h00, na Sra. do Outeiro.',
        image: unsplash('photo-1681157984736-1658c29dbbc3')
    },
    {
        category: 'Natal',
        date: '25 de dezembro de 2026',
        title: 'Votos de um Santo Natal',
        summary: 'A Unidade Pastoral de Penela deseja a todas as famílias um Natal cheio de paz.',
        image: unsplash('photo-1482330454287-3cf6611d0bc9')
    },
    {
        category: 'Serviço pastoral',
        date: '14 a 20 de dezembro de 2026',
        title: 'Horários das celebrações desta semana',
        summary: 'Consulte as Eucaristias e Celebrações da Palavra em toda a Unidade Pastoral.',
        image: unsplash('photo-1504052434569-70ad5836ab65')
    }
];

export type Mass = {
    date: string; // AAAA-MM-DD
    time: string;
    kind: 'Eucaristia' | 'Celebração da Palavra';
    place: string;
    note?: string;
};

export const WEEK_LABEL = '14 a 20 de dezembro de 2026';

const E = 'Eucaristia';
const P = 'Celebração da Palavra';

// Serviço Pastoral, por ordem cronológica
export const MASSES: Mass[] = [
    { date: '2026-12-15', time: '19:30', kind: E, place: 'Trilho' },
    { date: '2026-12-17', time: '10:00', kind: E, place: SANTA_EUFEMIA },
    { date: '2026-12-17', time: '19:30', kind: E, place: 'Fetais Fundeiros' },
    { date: '2026-12-18', time: '11:00', kind: E, place: 'Estalagem' },
    { date: '2026-12-18', time: '14:00', kind: E, place: 'UCC' },
    { date: '2026-12-18', time: '19:30', kind: E, place: 'Câneve', note: 'Nossa Senhora do Ó' },
    { date: '2026-12-19', time: '17:00', kind: E, place: 'Santo Amaro' },
    { date: '2026-12-19', time: '18:15', kind: P, place: 'Taliscas' },
    { date: '2026-12-19', time: '18:15', kind: E, place: 'Viavai' },
    { date: '2026-12-19', time: '18:30', kind: P, place: 'Cerejeiras' },
    { date: '2026-12-19', time: '19:30', kind: E, place: SANTA_EUFEMIA },
    { date: '2026-12-20', time: '09:00', kind: E, place: 'Espinhal' },
    { date: '2026-12-20', time: '10:30', kind: E, place: 'Cumeeira' },
    { date: '2026-12-20', time: '10:30', kind: E, place: 'Podentes' },
    { date: '2026-12-20', time: '10:30', kind: P, place: 'Rabaçal' },
    {
        date: '2026-12-20',
        time: '12:00',
        kind: E,
        place: SANTA_EUFEMIA,
        note: 'Com Bênção das Grávidas'
    },
    {
        date: '2026-12-20',
        time: '15:00',
        kind: E,
        place: 'Sra. do Outeiro',
        note: 'Festa de Nossa Senhora do Ó'
    }
];

export const PARISHES = [
    {
        name: 'Cumeeira',
        description: 'Igreja de raiz manuelina, com retábulo em talha da época de D. Pedro II.',
        patron: 'Padroeiro: São Sebastião',
        places: 'Grocinas, Louriceira, Câneve, Favacal, Ferraria de São João e outras',
        image: pexels('23158382')
    },
    {
        name: 'Espinhal',
        description: 'Igreja quinhentista de três naves, com retábulos em pedra de Ançã.',
        patron: 'Padroeiro: São Sebastião',
        places: 'Trilho, Louçainha, Pessegueiro, Relvas, Fetais Cimeiros e outras',
        image: pexels('34511872')
    },
    {
        name: 'Podentes',
        description: 'Igreja matriz do século XIII, marcada pela sua alta torre sineira.',
        patron: 'Padroeira: Nossa Senhora da Conceição',
        places: 'Alfafar, Casal da Azenha, Cheira, Gateira, Lagoa de Podentes e outras',
        image: unsplash('photo-1712627075927-3c441df5ee85')
    },
    {
        name: 'São Miguel, Santa Eufémia e Rabaçal',
        description: 'Reúne a igreja do Castelo de Penela, a de Santa Eufémia e a do Rabaçal.',
        patron: 'Três igrejas, uma só paróquia',
        places: 'Penela, Taliscas, Chainça, Ferrarias, Póvoa, Vale do Espinhal e outras',
        image: HERO.poster
    }
];

export const EVENTS = [
    {
        date: '2026-12-18',
        time: '19:30',
        title: 'Nossa Senhora do Ó',
        summary: 'Eucaristia no Câneve em honra de Nossa Senhora do Ó.',
        place: 'Câneve'
    },
    {
        date: '2026-12-20',
        time: '12:00',
        title: 'Bênção das Grávidas',
        summary: 'Durante a Eucaristia do 4.º Domingo do Advento.',
        place: SANTA_EUFEMIA
    },
    {
        date: '2026-12-20',
        time: '15:00',
        title: 'Festa de Nossa Senhora do Ó',
        summary: 'Eucaristia festiva na Sra. do Outeiro.',
        place: 'Sra. do Outeiro'
    }
];
