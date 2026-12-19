// Todo o conteúdo do site está neste ficheiro.
// As fotografias do Unsplash são provisórias e não mostram as igrejas da UPP.

const unsplash = (id: string, w = 940) =>
    `https://images.unsplash.com/${id}?crop=entropy&cs=srgb&fm=jpg&q=80&w=${w}`;

// Vídeo do castelo de Penela: canal City Travel Review, youtube.com/watch?v=-f-yUyU97RU, de 1:52 a 2:05.
// Ainda não há autorização: só aparece em `next dev`, e public/so-local está fora do Git.
// O site publicado usa o vídeo provisório.
export const HERO =
    process.env.NODE_ENV === 'development'
        ? { video: '/so-local/penela.mp4', poster: '/so-local/penela.webp' }
        : {
              video: 'https://assets.mixkit.co/videos/22707/22707-720.mp4',
              poster: unsplash('photo-1519677053485-abaa6744a08c', 1600)
          };

export const NAV = [
    { label: 'Notícias', href: '/#noticias' },
    { label: 'Missas', href: '/#missas' },
    { label: 'Paróquias', href: '/#paroquias' },
    { label: 'Eventos', href: '/#eventos' },
    { label: 'Contactos', href: '#contactos' }
];

// Os horários de atendimento e as ligações (LINKS) estão guardados, mas para já não aparecem no site
export const CONTACT = {
    phone: '925 634 632',
    phoneHref: 'tel:+351925634632',
    email: 'uppenela@gmail.com',
    facebook: 'https://www.facebook.com/p/Unidade-Pastoral-de-Penela-100064589028565/',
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

type NewsItem = {
    category: string;
    date: string;
    title: string;
    summary: string;
    image: string;
    /** Mostra a imagem inteira na notícia principal, para não cortar o texto que ela tem */
    wholeImage?: boolean;
};

// A primeira é a notícia principal
export const NEWS: NewsItem[] = [
    {
        category: 'Ano Novo',
        date: '1 de janeiro de 2027',
        title: 'Feliz Ano Novo',
        summary:
            'Antes de tudo, diga obrigado! A Unidade Pastoral de Penela deseja a todas as famílias um 2027 cheio de paz e esperança.',
        image: '/noticias/ano-novo.webp',
        wholeImage: true
    },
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

export type Parish = {
    slug: string;
    name: string;
    description: string;
    patron: string;
    image: string;
    /** Parte da foto que o cartão mostra, quando o centro não serve (object-position) */
    cardFocus?: string;
    /** Locais da lista MASSES que pertencem a esta paróquia */
    massPlaces: string[];
    /** Uma secção por igreja */
    churches: { name: string; image?: string; history: string[] }[];
    places: { name: string; chapel?: string }[];
};

// Fotos das paróquias: Câmara Municipal de Penela, cm-penela.pt/artigo-236-0 e artigo-98-101 (pedir autorização antes de publicar)
export const PARISHES: Parish[] = [
    {
        slug: 'cumeeira',
        name: 'Cumeeira',
        description: 'Igreja de raiz manuelina, com retábulo em talha da época de D. Pedro II.',
        patron: 'Padroeiro: São Sebastião',
        image: '/paroquias/cumeeira.webp',
        massPlaces: ['Cumeeira', 'Câneve'],
        churches: [
            {
                name: 'Igreja da Cumeeira',
                image: '/paroquias/cumeeira.webp',
                history: [
                    'A paróquia tem como padroeiro o mártir São Sebastião.',
                    'A construção da igreja assenta no estilo manuelino. Já sofreu bastantes alterações na sua estrutura em relação ao edifício inicial, devido às inúmeras obras de que foi alvo.',
                    'No interior destaca-se a cabeceira, onde encontramos um retábulo em talha da época de D. Pedro II, e duas capelas: uma de talha dourada, com a representação do Ecce Homo, e outra enriquecida por esculturas em pedra de Ançã.'
                ]
            }
        ],
        places: [
            { name: 'Bouçã' },
            { name: 'Cabeça Redonda', chapel: 'Nossa Senhora da Encarnação' },
            { name: 'Câneve', chapel: 'São João' },
            { name: 'Casal Novo' },
            { name: 'Cavadas' },
            { name: 'Favacal', chapel: 'Nossa Senhora da Conceição' },
            { name: 'Ferraria de São João', chapel: 'São João' },
            { name: 'Gagos' },
            { name: 'Grocinas', chapel: 'Nossa Senhora do Livramento' },
            { name: 'Louriceira', chapel: 'São Romão' },
            { name: 'Ribeirinho' },
            { name: 'São Paulo', chapel: 'São Paulo' },
            { name: 'Venda dos Moinhos', chapel: 'Santa Luzia' },
            { name: 'Vendas das Figueiras', chapel: 'Santo António' }
        ]
    },
    {
        slug: 'espinhal',
        name: 'Espinhal',
        description: 'Igreja quinhentista de três naves, com retábulos em pedra de Ançã.',
        patron: 'Padroeiro: São Sebastião',
        image: '/paroquias/espinhal.webp',
        massPlaces: ['Espinhal', 'Trilho'],
        churches: [
            {
                name: 'Igreja do Espinhal',
                image: '/paroquias/espinhal.webp',
                history: [
                    'A paróquia tem como padroeiro o mártir São Sebastião.',
                    'A igreja, quinhentista, junta o tardo-renascentista e o barroco. Tem três naves, com cobertura de madeira.',
                    'Possui retábulos tardo-renascentistas em pedra de Ançã, de oficina coimbrã seguidora da arte de João de Ruão, azulejos enxaquetados do século XVII, e o retábulo-mor e pinturas barrocas do século XVIII.',
                    'A frontaria setecentista é larga e dividida em três panos, um esquema corrente na região nos séculos XVIII e XIX. A torre é barroca, de feição regional.'
                ]
            }
        ],
        places: [
            { name: 'Bajancas Cimeiras' },
            { name: 'Bajancas Fundeiras' },
            { name: 'Cancelas' },
            { name: 'Carvalhal da Serra' },
            { name: 'Esquio' },
            { name: 'Fetais Cimeiros' },
            { name: 'Fojo' },
            { name: 'Louçainha' },
            { name: 'Malhada Velha' },
            { name: 'Pardieiros Fundeiros' },
            { name: 'Pessegueiro' },
            { name: 'Relvas' },
            { name: 'Silveira Pequena' },
            { name: 'Tarrasteira' },
            { name: 'Traquinai' },
            { name: 'Trilho' }
        ]
    },
    {
        slug: 'podentes',
        name: 'Podentes',
        description: 'Igreja matriz do século XIII, marcada pela sua alta torre sineira.',
        patron: 'Padroeira: Nossa Senhora da Conceição',
        image: '/paroquias/podentes.webp',
        massPlaces: ['Podentes'],
        churches: [
            {
                name: 'Igreja de Podentes',
                image: '/paroquias/podentes.webp',
                history: [
                    'A paróquia tem como padroeira Nossa Senhora da Conceição, Padroeira de Portugal.',
                    'A igreja matriz de Podentes remonta a 1272 ou 1274. Os registos históricos de 1320 indicam que tinha a invocação de Santa Maria e pertencia ao arcediago de Penela.',
                    'É um monumento com linhas exteriores simples e direitas, em que se destaca a alta torre, com dois sinos de bronze. O interior tem uma só nave, com uma capela única na cabeceira e altar-mor oitocentista.',
                    'Nas laterais há duas capelas. A da esquerda, do Santíssimo Sacramento, remonta ao século XVII. A da direita, em honra da Senhora do Rosário, é coberta por uma cúpula de pedra quinhentista e tem uma imagem da Senhora em pedra de Ançã, da época manuelina.',
                    'No templo existia ainda uma imagem trecentista da Virgem, da oficina do Mestre Pêro.'
                ]
            }
        ],
        places: [
            { name: 'Alfafar' },
            { name: 'Aradas' },
            { name: 'Casal da Azenha' },
            { name: 'Casinha' },
            { name: 'Cheira' },
            { name: 'Gateira' },
            { name: 'Lagoa de Podentes' },
            { name: 'Vendas de Podentes' }
        ]
    },
    {
        slug: 'sao-miguel-santa-eufemia-rabacal',
        name: 'São Miguel, Santa Eufémia e Rabaçal',
        description: 'Reúne a igreja do Castelo de Penela, a de Santa Eufémia e a do Rabaçal.',
        patron: 'Três igrejas, uma só paróquia',
        image: '/paroquias/sao-miguel.webp',
        cardFocus: '50% 10%',
        massPlaces: [
            SANTA_EUFEMIA,
            'Rabaçal',
            'Taliscas',
            'Cerejeiras',
            'Viavai',
            'Fetais Fundeiros'
        ],
        churches: [
            {
                name: 'São Miguel',
                image: '/paroquias/sao-miguel.webp',
                history: [
                    'Descrita no foral de 1137 como igreja românica, a Igreja de São Miguel fica no interior do Castelo de Penela e é um dos testemunhos da antiguidade desta fortaleza. Do templo original já nada resta, muito devido à profunda remodelação do século XVI.',
                    'Hoje enquadra-se no estilo renascentista. A capela-mor está toda revestida a talha dourada, sobretudo dos finais do século XVII, e guarda uma imagem da Senhora com o Menino, de 1530, da autoria de João de Ruão.',
                    'Em 1433, o Infante D. Pedro, Senhor de Penela, instituiu aqui o culto a São Miguel. Por sua intercessão, D. Duarte concedeu carta de feira franca à vila. A feira celebra-se até hoje, a 29 de setembro, dia de São Miguel e feriado municipal.'
                ]
            },
            {
                name: 'Santa Eufémia',
                image: '/paroquias/santa-eufemia.webp',
                history: [
                    'Monumento nacional pelo Decreto 5/2002. O conjunto atual data do século XVI, mas há registos da igreja já em 1254, o que sugere uma expansão do povoado para fora das muralhas.',
                    'É uma construção renascentista, com a fachada principal virada a oeste. Tem três naves separadas por arcadas toscanas, cobertura de madeira e três capelas na cabeceira. A capela-mor é abobadada em berço.',
                    'Destacam-se a forma como a arquitetura, as capelas e a decoração se integram, e os azulejos de estilo coimbrão presentes nas várias capelas.'
                ]
            },
            {
                name: 'Rabaçal',
                image: '/paroquias/rabacal.webp',
                history: [
                    'Pertenceu ao padroado do Mosteiro de Santa Cruz de Coimbra e, mais tarde, ao da Universidade. A construção remonta ao século XVI, mas a fachada atual é tipicamente neoclássica.',
                    'O edifício resulta de inúmeras reformas, das quais as mais importantes datam de 1788 a 1793. O interior tem uma única nave e uma cabeceira que guarda um retábulo oitocentista. Os altares laterais mostram o gosto neoclássico dos finais de setecentos.'
                ]
            }
        ],
        places: [
            { name: 'Além d’Água' },
            { name: 'Besteiro' },
            { name: 'Caldeirão' },
            { name: 'Camarinha' },
            { name: 'Camela' },
            { name: 'Carregã' },
            { name: 'Carvalhais' },
            { name: 'Carvalhal' },
            { name: 'Carvalheira da Boiça' },
            { name: 'Carvalhinhos' },
            { name: 'Casais do Cabra' },
            { name: 'Casal Pinto' },
            { name: 'Casalinho' },
            { name: 'Cerejeiras' },
            { name: 'Chainça' },
            { name: 'Chanca' },
            { name: 'Chão de Ourique' },
            { name: 'Chãs' },
            { name: 'Coidel' },
            { name: 'Cova da Lapa' },
            { name: 'Covão' },
            { name: 'Dueça' },
            { name: 'Espinheiro' },
            { name: 'Estrada de Viavai' },
            { name: 'Farelo' },
            { name: 'Fartosa' },
            { name: 'Ferrarias' },
            { name: 'Fetais Fundeiros' },
            { name: 'Fojo' },
            { name: 'Freixiosa' },
            { name: 'Infesto' },
            { name: 'Legacão' },
            { name: 'Melhorado' },
            { name: 'Nogueiras das Cerejeiras' },
            { name: 'Ordem' },
            { name: 'Pastor' },
            { name: 'Penela' },
            { name: 'Ponte da Veia' },
            { name: 'Ponte do Espinhal' },
            { name: 'Porto Judeus' },
            { name: 'Poupa' },
            { name: 'Póvoa' },
            { name: 'Rabaçal' },
            { name: 'Santo António' },
            { name: 'São Sebastião' },
            { name: 'São Simão' },
            { name: 'Senhora da Glória' },
            { name: 'Serradas da Freixiosa' },
            { name: 'Silveirinha' },
            { name: 'Taliscas' },
            { name: 'Tola' },
            { name: 'Tolica' },
            { name: 'Torre Chão Pereiro' },
            { name: 'Torre D. Jerónima' },
            { name: 'Vale do Espinhal' },
            { name: 'Viavai' },
            { name: 'Vieiros' }
        ]
    }
];

export type ParishEvent = {
    title: string;
    /** Lido por leitores de ecrã quando o cartaz abre */
    summary: string;
    image: string;
    /** Verdadeiro quando a imagem é um cartaz, que se pode abrir em grande */
    poster?: boolean;
    /** Por ordem. O site mostra a próxima e deixa de mostrar as que já passaram. */
    dates: { date: string; endDate?: string; time?: string; place: string }[];
};

export const EVENTS: ParishEvent[] = [
    {
        title: 'Luz da Paz de Belém',
        summary: 'Partilha da luz nas missas, com os escuteiros. Traga a sua vela.',
        image: '/eventos/luz-da-paz-de-belem.webp',
        poster: true,
        dates: [
            {
                date: '2026-12-19',
                endDate: '2026-12-20',
                place: 'Nas missas de Penela, Espinhal, Podentes, Cumeeira e Rabaçal'
            }
        ]
    },
    {
        title: 'Bênção das Grávidas',
        summary: `Na Eucaristia do 4.º Domingo do Advento. Inscrições: ${CONTACT.phone}.`,
        image: '/eventos/bencao-das-gravidas.webp',
        poster: true,
        dates: [{ date: '2026-12-20', time: '12:00', place: SANTA_EUFEMIA }]
    },
    {
        title: 'Festa de Nossa Senhora do Ó',
        summary: 'Eucaristia festiva na Sra. do Outeiro.',
        image: unsplash('photo-1602523961358-f9f03dd557db'),
        dates: [{ date: '2026-12-20', time: '15:00', place: 'Sra. do Outeiro' }]
    },
    {
        title: 'Missa Jovem',
        summary: 'Cada vez numa comunidade diferente.',
        image: '/eventos/missa-jovem.webp',
        poster: true,
        dates: [
            { date: '2027-01-09', time: '15:00', place: 'Podentes' },
            { date: '2027-02-06', time: '15:00', place: 'Cumeeira' },
            { date: '2027-04-03', time: '15:00', place: 'Taliscas' }
        ]
    }
];
