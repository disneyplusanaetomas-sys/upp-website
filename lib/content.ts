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

// Os horários de atendimento estão guardados, mas para já não aparecem no site
export const CONTACT = {
    phone: '925 634 632',
    phoneHref: 'tel:+351925634632',
    email: 'uppenela@gmail.com',
    address: 'Rua do Sol, n.º 6, 3230-253 Penela',
    hours: ['Quinta-feira: 10h30 – 12h00', 'Sábado: 09h30 – 10h30']
};

export const LINKS = [
    { label: 'Vatican News', href: 'https://www.vaticannews.va/pt.html' },
    { label: 'Diocese de Coimbra', href: 'https://www.diocesedecoimbra.pt' }
];

// Páginas de Facebook no rodapé.
export const FACEBOOK = [
    {
        label: 'Unidade Pastoral de Penela',
        href: 'https://www.facebook.com/p/Unidade-Pastoral-de-Penela-100064589028565/'
    },
    {
        label: 'Paróquia da Cumeeira',
        href: 'https://www.facebook.com/profile.php?id=61565449536121'
    },
    {
        label: 'Paróquia do Espinhal',
        href: 'https://www.facebook.com/profile.php?id=61555817431296'
    },
    {
        label: 'Paróquia do Rabaçal',
        href: 'https://www.facebook.com/profile.php?id=61584723661452'
    },
    {
        label: 'Catequese de Podentes',
        href: 'https://www.facebook.com/DPodentes'
    }
];

export const ACCENTS = ['bg-crimson text-white', 'bg-gold text-navy-dark', 'bg-navy text-white'];

const SANTA_EUFEMIA = 'Igreja de Santa Eufémia, Penela';
const SAO_MIGUEL = 'Igreja de São Miguel, Penela';

export const WEEK_LABEL = '28 de dezembro de 2026 a 3 de janeiro de 2027';

type NewsItem = {
    category: string;
    date: string;
    title: string;
    summary?: string;
    /** Mensagem completa, em parágrafos: aparece sobre a noite de Belém, sem imagem. Só na notícia principal. */
    message?: { text: string[]; author: string };
    image?: string;
};

// A primeira é a notícia principal; as outras ficam por data. Retirar as que já passaram.
export const NEWS: NewsItem[] = [
    {
        category: 'Mensagem',
        date: '30 de dezembro de 2026',
        title: 'Mensagem de Natal e Ano Novo',
        message: {
            text: [
                'À Unidade Pastoral de Penela,',
                'Neste tempo tão especial do Natal, em que celebramos o nascimento de Jesus, desejo que a luz de Belém ilumine os nossos corações e as nossas famílias, trazendo paz, alegria, esperança e renovando em cada um de nós a fé e a vontade de caminharmos juntos.',
                'Que o Menino Jesus nos ensine a viver com mais amor, humildade, solidariedade e espírito de partilha, tornando as nossas comunidades lugares de encontro, fraternidade e acolhimento, onde ninguém se sinta sozinho e onde todos encontrem razões para acreditar e esperar.',
                'Ao aproximarmo-nos de um Novo Ano, desejo a todos que 2027 seja um tempo de bênçãos, saúde, paz e renovada esperança.',
                'Que o Deus Menino acompanhe cada família, fortaleça os que atravessam momentos de dificuldade e nos ajude a continuar a construir, juntos, uma comunidade viva, unida e comprometida com o Evangelho.',
                'A todos, um Santo e Feliz Natal e um Ano Novo cheio da presença e do amor de Deus!'
            ],
            author: 'Padre Vítor Pauseiro'
        }
    },
    {
        category: 'Serviço pastoral',
        date: WEEK_LABEL,
        title: 'Horários das celebrações desta semana',
        summary: 'Consulte as Eucaristias e Celebrações da Palavra em toda a Unidade Pastoral.',
        image: '/noticias/missas.webp'
    }
];

export type Mass = {
    date: string; // AAAA-MM-DD
    time: string;
    kind: 'Eucaristia' | 'Celebração da Palavra';
    place: string;
    note?: string;
};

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
            'A igreja do Espinhal, dedicada a São Sebastião, é a maior do concelho de Penela. Foi construída na segunda metade do século XVI, a partir da ampliação de uma igreja mais antiga.',
            'Lá dentro, o espaço divide-se em três naves, separadas por arcos e colunas do século XVI, sob um teto de madeira. Na capela-mor brilha um retábulo barroco em talha dourada. As capelas ao lado, em pedra de Ançã, são um belo exemplo do Renascimento de Coimbra, na tradição do escultor João de Ruão.',
            'Vale a pena levantar os olhos para a pintura barroca do Juízo Final, por cima do arco que abre para a capela-mor, e reparar nos azulejos em xadrez do século XVII.',
            'A igreja resistiu a tempos difíceis. Uma tempestade, em maio de 1664, e o terramoto de 1755 causaram grandes estragos. Nas obras do final do século XVIII, a torre passou para o lado da igreja, um pouco recuada em relação à fachada.',
            'Em 1811, durante as invasões francesas, as tropas usaram a igreja como cavalariça, danificaram altares e imagens e queimaram o púlpito. A recuperação, conduzida pelo pároco António Simões Antunes, terminou com a reabertura a 5 de dezembro de 1887. Em 1898, um raio atingiu a fachada, e as obras prolongaram-se até julho de 1900.',
            'O Espinhal é também a terra natal do bispo D. Vicente da Gama Leal, nascido em 1713.'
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
        patron: 'Padroeira: Nossa Senhora da Purificação',
        church: 'Igreja de Podentes',
        image: '/paroquias/podentes.webp',
        massPlaces: ['Podentes'],
        history: [
            'Nossa Senhora da Purificação é a padroeira de Podentes e celebra-se a 2 de fevereiro.',
            'A história cristã desta terra é muito antiga. Em 1274 já havia aqui uma igreja, e documentos de 1320 e 1321 mostram que era dedicada a Santa Maria. Podentes, que já era concelho em 1222, recebeu foral de D. Manuel I em 1514 e passou a fazer parte do concelho de Penela em 1836.',
            'A igreja que hoje vemos deve o seu aspeto às grandes obras do século XIX. É ampla e de linhas simples, com uma só nave e um altar-mor da mesma época.',
            'Vale a pena conhecer as duas capelas laterais. À esquerda fica a do Santíssimo Sacramento, do século XVII. À direita, a de Nossa Senhora do Rosário tem uma cúpula de pedra do século XVI e guarda uma imagem de Nossa Senhora, também em pedra, do tempo de D. Manuel I.',
            'A igreja teve ainda uma imagem da Virgem do século XIV, feita na oficina de Mestre Pêro. No exterior, destaca-se a torre sineira, à esquerda do edifício, com dois sinos de bronze.'
        ],
        feasts: [
            {
                when: '2 de fevereiro',
                name: 'Nossa Senhora da Purificação'
            },
            {
                when: 'Último domingo de agosto',
                name: 'Nossa Senhora das Neves',
                detail: 'Em Alfafar.'
            },
            { when: 'Setembro', name: 'Nossa Senhora da Piedade', detail: 'Na igreja matriz.' },
            { when: 'Todos os anos', name: 'Corpo de Deus' },
            {
                when: 'Todos os anos',
                name: 'Peregrinação a Nossa Senhora do Pranto, Dornes',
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
            'A igreja de São Miguel fica dentro das muralhas do Castelo de Penela, e a sua história começa quase com a de Portugal. O foral que D. Afonso Henriques deu à vila em 1137 já fala de uma igreja e, em 1160, há notícia de que era dedicada a São Miguel, como ainda hoje.',
            'Esteve ligada à coroa desde o início do reino, e D. Dinis doou-a à Infanta D. Isabel em 1297. Na primeira metade do século XV, foi aumentada pelo Infante D. Pedro, duque de Coimbra e senhor de Penela. O edifício que hoje vemos resulta sobretudo das grandes obras da segunda metade do século XVI.',
            'Lá dentro, duas filas de arcos e colunas renascentistas dividem o espaço em três naves, sob um teto de madeira. A capela-mor é larga, e os altares são de talha barroca. Os laterais, em talha dourada, são típicos do reinado de D. Pedro II.',
            'Entre as esculturas, a mais notável é a de Nossa Senhora com o Menino, em pedra, feita por João de Ruão na década de 1530. Vale a pena reparar também nas imagens de Santa Ana e de Nossa Senhora da Nazaré.',
            'A torre sineira ficou mais alta na década de 1940, para receber o relógio municipal. Tem um sino de 1778, dedicado a São Sebastião, e outro de 1872.',
            'O pároco vivia no próprio castelo, no paço que o Infante D. Pedro doou à igreja. Desde 1952, São Miguel e Santa Eufémia partilham o mesmo pároco.'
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
            'A igreja de Santa Eufémia nasceu quando a vila de Penela começou a crescer para sul. Já existia em 1254 e pertencia à Ordem de São Bento de Avis. Desse tempo resta uma peça curiosa: o topo de uma coluna românica, hoje transformado em pia de água benta.',
            'A igreja que hoje vemos é do século XVI e um bom exemplo do Renascimento na região do Mondego. Tem três naves separadas por arcos, teto de madeira e três capelas ao fundo, com azulejos ao estilo de Coimbra. A porta principal é de 1551 e o altar de Santo António de 1561.',
            'Lá dentro, vale a pena procurar o altar do Espírito Santo, em pedra de Ançã, feito nas oficinas de Coimbra. Repare também na imagem gótica de Nossa Senhora do Rosário, da segunda metade do século XV, e na pia batismal manuelina.',
            'Na década de 1950, o exterior mudou bastante: fecharam-se três janelas, abriu-se uma grande janela redonda e a torre sineira ficou mais alta. As últimas grandes obras de conservação foram feitas em 1995 e 1996.',
            'Desde 2002, a igreja é monumento nacional. Foram também classificadas três peças do interior: a imagem de Nossa Senhora com o Menino, a de Santa Eufémia e o altar do Espírito Santo.',
            'Há ainda uma história para contar. Em 1811, para que as tropas francesas não roubassem a custódia de prata dourada, levaram-na para São João do Deserto. Um pastor guardou-a dia e noite, escondida debaixo de pedras e feno, até as tropas serem expulsas.'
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
            'A igreja do Rabaçal é dedicada a Santa Maria Madalena, padroeira da paróquia. Nasceu no século XVI e esteve ligada ao Mosteiro de Santa Cruz de Coimbra e, mais tarde, à Universidade.',
            'O edifício que hoje vemos é fruto de várias obras, sobretudo entre 1788 e 1793, com os últimos acabamentos em 1795. A fachada, de estilo neoclássico, encanta pela simplicidade. Lá dentro, a igreja tem uma só nave, um retábulo do século XIX na capela-mor e duas esculturas do século XVIII, de São Domingos e de Santa Teresa.',
            'Em 2005, a terra revelou uma surpresa. A 5 de julho, ao abrir-se uma vala junto ao muro da igreja, foram encontradas esculturas góticas em pedra, dos séculos XV e XVI. Representam Santa Maria Madalena, Santo António, Nossa Senhora da Piedade, a Santíssima Trindade e São Sebastião. Estão incompletas, talvez por causa da passagem das tropas de Napoleão, em 1811.',
            'A memória da paróquia guarda-se também em papel: o livro de registos mais antigo que se conhece é de 1611 e está no Arquivo da Universidade de Coimbra.'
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
    // Tema: mensagem do Papa Leão XIV para o 60.º Dia Mundial da Paz (vatican.va).
    // Pintura: Bouguereau, Madonna das Rosas, 1903 (domínio público, Wikimedia Commons)
    {
        title: 'Dia Mundial da Paz',
        summary:
            'Dia de Santa Maria, Mãe de Deus. Tema: Desarmar a tecnologia, servir a paz. Celebrações: 09:00 Espinhal; 10:30 Cumeeira, Podentes e Rabaçal (Celebração da Palavra); 11:30 Taliscas; 12:00 São Miguel, Penela.',
        image: '/eventos/dia-mundial-da-paz-azul.webp',
        poster: true,
        dates: [{ date: '2027-01-01', place: 'Em todas as paróquias' }]
    },
    {
        title: 'Fogaças do Menino Jesus',
        summary: 'Eucaristia em São Sebastião.',
        image: unsplash('photo-1438032005730-c779502df39b'),
        dates: [{ date: '2027-01-03', time: '15:00', place: 'São Sebastião' }]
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
