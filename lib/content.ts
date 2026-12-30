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
const SAO_MIGUEL = 'Igreja de São Miguel, Penela';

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
        date: '28 de dezembro de 2026 a 3 de janeiro de 2027',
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

export const WEEK_LABEL = '28 de dezembro de 2026 a 3 de janeiro de 2027';

/** Dias com nome próprio no calendário litúrgico */
export const DAY_NOTES: Record<string, string> = {
    '2027-01-01': 'Dia de Santa Maria, Mãe de Deus',
    '2027-01-03': 'Domingo da Epifania do Senhor'
};

const E = 'Eucaristia';
const P = 'Celebração da Palavra';

// Serviço Pastoral, por ordem cronológica
export const MASSES: Mass[] = [
    { date: '2026-12-31', time: '10:00', kind: E, place: SANTA_EUFEMIA },
    { date: '2027-01-01', time: '09:00', kind: E, place: 'Espinhal' },
    { date: '2027-01-01', time: '10:30', kind: E, place: 'Cumeeira' },
    { date: '2027-01-01', time: '10:30', kind: E, place: 'Podentes' },
    { date: '2027-01-01', time: '10:30', kind: P, place: 'Rabaçal' },
    { date: '2027-01-01', time: '11:30', kind: E, place: 'Taliscas' },
    { date: '2027-01-01', time: '12:00', kind: E, place: SAO_MIGUEL },
    { date: '2027-01-02', time: '17:00', kind: E, place: 'Viavai' },
    { date: '2027-01-02', time: '18:15', kind: E, place: 'Santo Amaro' },
    { date: '2027-01-02', time: '18:30', kind: P, place: 'Cerejeiras' },
    { date: '2027-01-02', time: '19:30', kind: E, place: SANTA_EUFEMIA },
    { date: '2027-01-03', time: '09:00', kind: E, place: 'Espinhal' },
    { date: '2027-01-03', time: '10:30', kind: P, place: 'Cumeeira' },
    { date: '2027-01-03', time: '10:30', kind: E, place: 'Podentes' },
    { date: '2027-01-03', time: '10:30', kind: E, place: 'Rabaçal' },
    { date: '2027-01-03', time: '12:00', kind: E, place: SAO_MIGUEL },
    {
        date: '2027-01-03',
        time: '15:00',
        kind: E,
        place: 'São Sebastião',
        note: 'Fogaças do Menino Jesus'
    }
];

export type Parish = {
    slug: string;
    name: string;
    description: string;
    patron: string;
    church: string;
    image: string;
    /** Parte da foto que o cartão mostra, quando o centro não serve (object-position) */
    cardFocus?: string;
    /** Locais da lista MASSES que pertencem a esta paróquia */
    massPlaces: string[];
    history: string[];
    /** Por ordem do ano. Vazio quando ainda não temos a informação. */
    feasts: { when: string; name: string; detail?: string }[];
    places: { name: string; chapels?: string[] }[];
};

// Textos, capelas e festas: documento enviado pelo cliente em dezembro de 2026 (não inclui a Cumeeira).
// Povoações: cm-penela.pt/artigo-71-0.
// Fotos: Câmara Municipal de Penela, cm-penela.pt/artigo-236-0 e artigo-98-101 (falta autorização).
// A confirmar com o cliente: a padroeira de Podentes (Conceição ou Purificação).
export const PARISHES: Parish[] = [
    {
        slug: 'cumeeira',
        name: 'Cumeeira',
        description: 'Igreja de raiz manuelina, com retábulo em talha da época de D. Pedro II.',
        patron: 'Padroeiro: São Sebastião',
        church: 'Igreja da Cumeeira',
        image: '/paroquias/cumeeira.webp',
        massPlaces: ['Cumeeira', 'Câneve'],
        history: [
            'A paróquia tem como padroeiro o mártir São Sebastião.',
            'A construção da igreja assenta no estilo manuelino. Já sofreu bastantes alterações na sua estrutura em relação ao edifício inicial, devido às inúmeras obras de que foi alvo.',
            'No interior destaca-se a cabeceira, onde encontramos um retábulo em talha da época de D. Pedro II, e duas capelas: uma de talha dourada, com a representação do Ecce Homo, e outra enriquecida por esculturas em pedra de Ançã.'
        ],
        feasts: [],
        places: [
            { name: 'Bouçã' },
            { name: 'Cabeça Redonda', chapels: ['Capela de Nossa Senhora da Encarnação'] },
            { name: 'Câneve', chapels: ['Capela de São João'] },
            { name: 'Casal Novo' },
            { name: 'Cavadas' },
            { name: 'Favacal', chapels: ['Capela de Nossa Senhora da Conceição'] },
            { name: 'Ferraria de São João', chapels: ['Capela de São João'] },
            { name: 'Gagos' },
            { name: 'Grocinas', chapels: ['Capela de Nossa Senhora do Livramento'] },
            { name: 'Louriceira', chapels: ['Capela de São Romão'] },
            { name: 'Ribeirinho' },
            { name: 'São Paulo', chapels: ['Capela de São Paulo'] },
            { name: 'Venda dos Moinhos', chapels: ['Capela de Santa Luzia'] },
            { name: 'Vendas das Figueiras', chapels: ['Capela de Santo António'] }
        ]
    },
    {
        slug: 'espinhal',
        name: 'Espinhal',
        description:
            'A maior igreja do concelho, quinhentista, de três naves e retábulos em pedra de Ançã.',
        patron: 'Padroeiro: São Sebastião',
        church: 'Igreja do Espinhal',
        image: '/paroquias/espinhal.webp',
        massPlaces: ['Espinhal', 'Trilho'],
        history: [
            'É o maior templo religioso do concelho de Penela. Dedicada a São Sebastião, a igreja data da segunda metade do século XVI e resultou da ampliação de um templo mais antigo. Estava anexa à colegiada de São Miguel de Penela, cujo pároco nomeava o vigário.',
            'O interior tem três naves, com arcadas sustentadas por colunas jónicas do século XVI, e cobertura de madeira. A capela-mor guarda um retábulo barroco de talha dourada. As capelas colaterais, em pedra de Ançã, são um conjunto notável do renascimento tardio, próprio das oficinas coimbrãs seguidoras da arte de João de Ruão.',
            'Sobre o arco triunfal destaca-se uma pintura barroca do Juízo Final. A igreja tem ainda azulejos enxaquetados do século XVII.',
            'Uma tempestade, em maio de 1664, e o terramoto de 1755 causaram-lhe grandes estragos. Na reparação do final do século XVIII, a torre foi posta de lado e recuada em relação à frontaria.',
            'Em 1811, as tropas francesas usaram a igreja como cavalariça e danificaram altares e imagens; até o púlpito foi queimado. A recuperação, liderada pelo pároco António Simões Antunes, permitiu reinaugurá-la a 5 de dezembro de 1887. Em 1898, um raio atingiu a frontaria, e as obras duraram até julho de 1900.',
            'No Espinhal nasceu, em 1713, o bispo D. Vicente da Gama Leal. A paróquia teve pároco residente até 2004.'
        ],
        feasts: [
            {
                when: '20 de janeiro',
                name: 'São Sebastião',
                detail: 'Missa solene e procissão, no dia do padroeiro ou num dia próximo.'
            },
            {
                when: 'Último domingo de maio',
                name: 'Nossa Senhora de Fátima',
                detail: 'Procissão de velas na vila, depois de um mês de recitação do terço.'
            },
            { when: 'Junho', name: 'Santo António do Calvário' },
            { when: 'Último domingo de agosto', name: 'Nossa Senhora da Piedade' },
            { when: 'Dia de Cristo Rei', name: 'Sagrado Coração de Jesus' },
            {
                when: 'Todos os anos',
                name: 'Corpo de Deus',
                detail: 'Missa solene e procissão eucarística.'
            },
            {
                when: 'Todos os anos',
                name: 'Nossa Senhora dos Milagres',
                detail: 'Em Fetais Cimeiros.'
            },
            {
                when: 'Todos os anos',
                name: 'São João do Deserto',
                detail: 'Na Serra de Santa Maria, uma devoção cuja origem se perde no tempo.'
            }
        ],
        places: [
            {
                name: 'Bajancas Cimeiras',
                chapels: ['Capela de São João Soberbo', 'Capela de Nossa Senhora do Amparo']
            },
            { name: 'Bajancas Fundeiras' },
            { name: 'Cabo d’Aldeia', chapels: ['Capela de Santa Luzia (capela mortuária)'] },
            { name: 'Cancelas' },
            { name: 'Carvalhal da Serra' },
            {
                name: 'Espinhal',
                chapels: [
                    'Capela de Santo Cristo',
                    'Capela do Senhor dos Aflitos',
                    'Capela de Nossa Senhora da Piedade do Calvário'
                ]
            },
            { name: 'Esquio' },
            { name: 'Fetais Cimeiros', chapels: ['Capela de Nossa Senhora dos Milagres'] },
            { name: 'Fojo' },
            { name: 'Louçainha' },
            { name: 'Malhada Velha' },
            { name: 'Pardieiros Fundeiros' },
            { name: 'Pessegueiro' },
            { name: 'Relvas' },
            { name: 'Serra de Santa Maria', chapels: ['Capela de São João do Deserto'] },
            { name: 'Silveira', chapels: ['Capela de Nossa Senhora de Guadalupe'] },
            { name: 'Silveira Pequena' },
            { name: 'Tarrasteira' },
            { name: 'Traquinai' },
            { name: 'Trilho', chapels: ['Capela de São Pedro'] }
        ]
    },
    {
        slug: 'podentes',
        name: 'Podentes',
        description: 'Igreja com origem no século XIII, marcada pela sua alta torre sineira.',
        patron: 'Padroeira: Nossa Senhora da Conceição',
        church: 'Igreja de Podentes',
        image: '/paroquias/podentes.webp',
        massPlaces: ['Podentes'],
        history: [
            'A paróquia tem como padroeira Nossa Senhora da Conceição, Padroeira de Portugal.',
            'Já existia uma igreja em Podentes em 1274. Os documentos do arcediagado de Penela, de 1320-1321, dão-lhe a invocação de Santa Maria.',
            'Podentes já era concelho em 1222. Recebeu foral manuelino em 1514 e foi integrado no concelho de Penela em 1836.',
            'O edifício atual é amplo, de linhas simples e direitas, e resulta de grandes obras de remodelação no século XIX. O interior tem uma só nave, uma capela única na cabeceira e altar-mor oitocentista.',
            'Nas laterais há duas capelas. A da esquerda, do Santíssimo Sacramento, é do século XVII. A da direita, de Nossa Senhora do Rosário, é coberta por uma cúpula de pedra do século XVI e guarda uma imagem de Nossa Senhora em pedra, da época manuelina.',
            'No templo existia ainda uma imagem trecentista da Virgem, da oficina do Mestre Pêro. A torre sineira, com dois sinos de bronze, fica à esquerda da igreja e pertence à Junta de Freguesia.'
        ],
        feasts: [
            {
                when: '2 de fevereiro',
                name: 'Nossa Senhora da Purificação',
                detail: 'Celebra-se com uma missa.'
            },
            {
                when: 'Último domingo de agosto',
                name: 'Nossa Senhora das Neves',
                detail: 'Em Alfafar. É uma festa muito antiga, e a capela tem uma irmandade fundada em 1903.'
            },
            { when: 'Setembro', name: 'Nossa Senhora da Piedade', detail: 'Na igreja matriz.' },
            { when: 'Todos os anos', name: 'Corpo de Deus' },
            {
                when: 'Todos os anos',
                name: 'Peregrinação da Bandeira a Dornes',
                detail: 'Realiza-se há mais de um século.'
            }
        ],
        places: [
            { name: 'Alfafar', chapels: ['Capela de Nossa Senhora das Neves'] },
            { name: 'Aradas' },
            { name: 'Casal da Azenha', chapels: ['Capela de Nossa Senhora da Piedade'] },
            { name: 'Casinha' },
            { name: 'Cheira', chapels: ['Capela de Nossa Senhora da Saúde'] },
            { name: 'Gateira', chapels: ['Capela de Nossa Senhora'] },
            { name: 'Lagoa de Podentes', chapels: ['Capela de São Tiago'] },
            { name: 'Podentes', chapels: ['Capela de São Pedro'] },
            { name: 'Vendas de Podentes', chapels: ['Capela de Santo António'] }
        ]
    },
    {
        slug: 'sao-miguel',
        name: 'São Miguel',
        description: 'A igreja do Castelo de Penela, renascentista, com altares em talha dourada.',
        patron: 'Padroeiro: São Miguel Arcanjo',
        church: 'Igreja de São Miguel',
        image: '/paroquias/sao-miguel.webp',
        cardFocus: '50% 10%',
        massPlaces: [SAO_MIGUEL, 'Santo Amaro', 'São Sebastião', 'Sra. do Outeiro'],
        history: [
            'A Igreja de São Miguel fica dentro do Castelo de Penela. O foral de 1137, dado por D. Afonso Henriques, já fala de uma igreja, e em 1160 aparece a referência a um templo com a invocação de São Miguel, que se mantém até hoje.',
            'Pertenceu ao padroado real desde a fundação da monarquia, e D. Dinis doou-a à Infanta D. Isabel em 1297. Na primeira metade do século XV, o Infante D. Pedro, duque de Coimbra e senhor de Penela, aumentou o templo. O edifício atual resulta sobretudo da grande remodelação da segunda metade do século XVI.',
            'Tem três naves e uma larga capela-mor, com cobertura de madeira assente em duas arcadas de colunas renascentistas. Os altares são de talha barroca, e os laterais, em talha dourada, são típicos do reinado de D. Pedro II.',
            'Entre as esculturas destaca-se a imagem de Nossa Senhora com o Menino, em pedra, de João de Ruão, da década de 1530. São também de notar as imagens de Santa Ana e de Nossa Senhora da Nazaré.',
            'Na década de 1940, a torre sineira foi aumentada para receber o relógio municipal. Os sinos são de 1778, dedicado a São Sebastião, e de 1872.',
            'O pároco vivia no paço que o Infante D. Pedro tinha no castelo e que doou à igreja. Desde 1952, São Miguel e Santa Eufémia partilham o mesmo pároco.'
        ],
        feasts: [
            { when: '2.º domingo de Páscoa', name: 'São Sebastião', detail: 'Em São Sebastião.' },
            {
                when: 'Pentecostes',
                name: 'Divino Espírito Santo',
                detail: 'Missa solene na capela da Chainça.'
            },
            { when: '1.º domingo de junho', name: 'Santo Amaro', detail: 'Em Santo Amaro.' },
            { when: 'Último fim de semana de julho', name: 'Santo António da Ribeira' },
            {
                when: '15 de agosto',
                name: 'Nossa Senhora da Nazaré',
                detail: 'Padroeira da vila de Penela. É certamente a festa religiosa mais antiga: já se fazia no século XIV.'
            },
            {
                when: '29 de setembro',
                name: 'São Miguel Arcanjo',
                detail: 'Missa solene do padroeiro, no dia da Feira de São Miguel e feriado municipal.'
            },
            {
                when: '8 de dezembro',
                name: 'Imaculada Conceição',
                detail: 'Missa solene na capela de Nossa Senhora da Conceição, em Penela.'
            }
        ],
        places: [
            { name: 'Além d’Água' },
            { name: 'Camarinha' },
            { name: 'Carregã' },
            { name: 'Carvalhal' },
            { name: 'Carvalheira da Boiça' },
            { name: 'Casais do Cabra' },
            { name: 'Casal Pinto' },
            { name: 'Casalinho' },
            { name: 'Chainça', chapels: ['Capela do Divino Espírito Santo'] },
            { name: 'Chão de Ourique' },
            { name: 'Covão' },
            { name: 'Espinheiro' },
            { name: 'Ferrarias' },
            { name: 'Infesto' },
            { name: 'Melhorado' },
            { name: 'Monte de Vez', chapels: ['Capela da Senhora do Monte'] },
            { name: 'Pastor' },
            { name: 'Penela', chapels: ['Capela de Nossa Senhora da Conceição'] },
            { name: 'Poupa' },
            { name: 'Póvoa de Chão de Ourique', chapels: ['Capela de São Pedro'] },
            { name: 'Santo Amaro', chapels: ['Capela de Santo Amaro'] },
            { name: 'Santo António da Ribeira', chapels: ['Capela de Santo António da Ribeira'] },
            { name: 'São Sebastião' },
            { name: 'São Simão', chapels: ['Capela de Nossa Senhora da Graça'] },
            { name: 'Senhora do Outeiro', chapels: ['Capela da Senhora do Ó'] },
            { name: 'Silveirinha' },
            { name: 'Tola', chapels: ['Capela de Nossa Senhora do Livramento'] },
            { name: 'Tolica' },
            { name: 'Torre D. Jerónima' },
            { name: 'Vale do Espinhal' }
        ]
    },
    {
        slug: 'santa-eufemia',
        name: 'Santa Eufémia',
        description: 'Monumento nacional, exemplo da arte renascentista da bacia do Mondego.',
        patron: 'Padroeira: Santa Eufémia, mártir',
        church: 'Igreja de Santa Eufémia',
        image: '/paroquias/santa-eufemia.webp',
        massPlaces: [SANTA_EUFEMIA, 'Taliscas', 'Cerejeiras', 'Viavai', 'Fetais Fundeiros'],
        history: [
            'A Igreja de Santa Eufémia nasceu com a expansão da vila de Penela para sul. Já existia em 1254 e pertencia à Ordem de São Bento de Avis. Dessa época resta um capitel românico, transformado em pia de água benta.',
            'O conjunto atual, do século XVI, representa bem a arte renascentista da bacia do Mondego. Tem três naves separadas por arcadas toscanas, cobertura de madeira e três capelas na cabeceira, com azulejos de estilo coimbrão. O portal principal é de 1551 e o altar de Santo António de 1561.',
            'Destacam-se o altar do Espírito Santo, em pedra de Ançã, das oficinas coimbrãs, a imagem gótica de Nossa Senhora do Rosário, da segunda metade do século XV, e a pia batismal manuelina.',
            'Na década de 1950, o exterior foi profundamente alterado: fecharam-se três janelas, abriu-se um grande óculo e a torre sineira ficou mais alta. A última grande obra de conservação foi feita em 1995 e 1996.',
            'A igreja é monumento nacional desde 2002. Foram também classificadas três peças do interior: a imagem de Nossa Senhora com o Menino, a de Santa Eufémia e o altar do Espírito Santo.',
            'Em 1811, para a custódia de prata dourada não ser roubada pelas tropas francesas, levaram-na para São João do Deserto. Um pastor guardou-a dia e noite, escondida debaixo de pedras e fenos, até as tropas serem expulsas.'
        ],
        feasts: [
            {
                when: '3.º domingo de Páscoa',
                name: 'Nossa Senhora do Pranto',
                detail: 'Em Viavai.'
            },
            {
                when: 'Junho',
                name: 'Santo António',
                detail: 'No Convento de Santo António, em Penela.'
            },
            {
                when: '2.º domingo de julho',
                name: 'Senhora da Glória',
                detail: 'Na Senhora da Glória.'
            },
            { when: 'Agosto', name: 'Nossa Senhora da Piedade', detail: 'Nas Taliscas.' },
            {
                when: '14 de agosto',
                name: 'Nossa Senhora da Nazaré',
                detail: 'A imagem fica na igreja cerca de uma semana. Na noite de 14 há missa e procissão de velas até São Miguel.'
            },
            { when: '16 de setembro', name: 'Santa Eufémia', detail: 'Missa no dia da padroeira.' },
            {
                when: 'Todos os anos',
                name: 'Corpo de Deus',
                detail: 'Em Penela, alterna entre Santa Eufémia e São Miguel.'
            }
        ],
        places: [
            { name: 'Besteiro' },
            { name: 'Caldeirão' },
            { name: 'Camela' },
            { name: 'Carregã' },
            { name: 'Carvalhais', chapels: ['Capela de São Mateus'] },
            { name: 'Carvalhinhos' },
            { name: 'Casal Pinto' },
            { name: 'Cerejeiras', chapels: ['Capela de Nossa Senhora da Graça'] },
            { name: 'Chãs' },
            { name: 'Coidel' },
            { name: 'Cova da Lapa', chapels: ['Capela de Nossa Senhora das Candeias'] },
            { name: 'Dueça' },
            { name: 'Estrada de Viavai' },
            { name: 'Farelo' },
            { name: 'Fetais Fundeiros', chapels: ['Capela de Santo António da Lapa'] },
            { name: 'Fojo' },
            { name: 'Freixiosa', chapels: ['Capela de São Silvestre'] },
            { name: 'Nogueiras das Cerejeiras' },
            { name: 'Pastor' },
            {
                name: 'Penela',
                chapels: [
                    'Igreja do Convento de Santo António',
                    'Igreja da Misericórdia',
                    'Capela de São Lourenço'
                ]
            },
            { name: 'Ponte da Veia' },
            { name: 'Ponte do Espinhal' },
            { name: 'Porto Judeus' },
            { name: 'Poupa' },
            { name: 'Santo Estêvão', chapels: ['Capela de Santo Estêvão'] },
            { name: 'Senhora da Glória', chapels: ['Capela de Nossa Senhora da Glória'] },
            { name: 'Serradas da Freixiosa' },
            { name: 'Taliscas', chapels: ['Capela de Nossa Senhora da Piedade'] },
            { name: 'Torre Chão Pereiro', chapels: ['Capela de Nossa Senhora das Candeias'] },
            { name: 'Vale do Espinhal' },
            { name: 'Viavai', chapels: ['Capela de Nossa Senhora do Pranto'] },
            { name: 'Vieiros' }
        ]
    },
    {
        slug: 'rabacal',
        name: 'Rabaçal',
        description: 'Igreja de fachada neoclássica, com esculturas dos séculos XV e XVI.',
        patron: 'Padroeira: Santa Maria Madalena',
        church: 'Igreja do Rabaçal',
        image: '/paroquias/rabacal.webp',
        massPlaces: ['Rabaçal'],
        history: [
            'A Igreja de Santa Maria Madalena pertenceu ao padroado do Mosteiro de Santa Cruz de Coimbra e, mais tarde, ao da Universidade. A construção remonta ao século XVI, mas o edifício atual resulta de várias reformas, sobretudo entre 1788 e 1793, com acabamentos ainda em 1795.',
            'A fachada é muito simples, de traça neoclássica. O interior tem uma só nave, e a capela-mor guarda um retábulo oitocentista. São de notar duas esculturas setecentistas, de São Domingos e de Santa Teresa.',
            'A 5 de julho de 2005, ao abrir-se uma vala junto ao muro da igreja, foi descoberto um conjunto de esculturas góticas em pedra, dos séculos XV e XVI: Santa Maria Madalena, Santo António, Nossa Senhora da Piedade, Santíssima Trindade e São Sebastião. Estão incompletas, talvez devido à passagem das tropas napoleónicas em 1811.',
            'O livro de registos mais antigo que se conhece desta paróquia é de 1611 e está no Arquivo da Universidade de Coimbra.'
        ],
        feasts: [],
        places: [
            { name: 'Chanca', chapels: ['Capela de Santa Luzia'] },
            { name: 'Fartosa', chapels: ['Capela de Santa Ana'] },
            { name: 'Legacão' },
            { name: 'Ordem' },
            {
                name: 'Rabaçal',
                chapels: [
                    'Capela de São João',
                    'Capela de São Jorge',
                    'Capela de Nossa Senhora da Piedade'
                ]
            }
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
