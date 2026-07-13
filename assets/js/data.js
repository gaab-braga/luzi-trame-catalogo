/* ==========================================================================
   DADOS DO CATÁLOGO — edite apenas este arquivo para produtos e slides.

   COMO FUNCIONAM AS IMAGENS (campo "img"):
   - URL completa (começando com "http") → usada como está.
     As URLs do Unsplash abaixo são MOCK/exemplo.
   - Apenas o nome do arquivo (ex.: "necessaire-luzi.jpg") → o site busca
     automaticamente em images/<slug-da-categoria>/<arquivo>.
     Ex.: na categoria de slug "bolsas-clutch", "necessaire-luzi.jpg"
     vira "images/bolsas-clutch/necessaire-luzi.jpg".
   - Qualquer proporção de foto funciona: o layout corta para 3:4 (produtos)
     e tela cheia (hero) sem distorcer.
   - Se o arquivo não existir, um placeholder elegante da marca é exibido.

   PREÇOS: use número (ex.: 120 ou 264.9). A formatação R$ é automática.
   ========================================================================== */

// Slides do carrossel de abertura. Imagens locais vão em images/hero/.
const heroSlides = [
    {
        title: "Luzi Trame",
        subtitle: "Coleção Exclusiva Terracota",
        img: "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=1920&q=80", // mock — troque por ex.: "abertura.jpg"
    },
    {
        title: "Arte em Fios",
        subtitle: "Bolsas & Acessórios Artesanais",
        img: "https://images.unsplash.com/photo-1614179689702-355944cd0918?auto=format&fit=crop&w=1920&q=80", // mock
    },
    {
        title: "Design Elegante",
        subtitle: "Feito à mão para você",
        img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1920&q=80", // mock
    },
];

// Categorias e produtos. O "slug" É o nome da subpasta em images/.
const catalogData = [
    {
        category: "Bolsas Clutch",
        slug: "bolsas-clutch",
        products: [
            {
                name: "Necessaire Luzi",
                price: 120,
                desc: "Bolsa compacta com alça de mão no modelo chapado. Possui forro interno em tecido e zíper.",
                img: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80", // mock — troque por ex.: "necessaire-luzi.jpg"
                details: [
                    "Material: Fio náutico premium",
                    "Medidas: 22cm (L) x 15cm (A)",
                    "Forro: Tricoline 100% algodão",
                    "Fecho: Zíper metálico",
                ],
            },
            {
                name: "Bolsa Flores",
                price: 329,
                desc: "Sofisticação e artesanato em uma única peça. Confeccionada com mix de fios acetinados.",
                img: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&w=600&q=80", // mock
                details: [
                    "Material: Fio de malha com acetinado",
                    "Detalhe: Aplicação de flores em crochê",
                    "Medidas: 25cm (L) x 18cm (A) x 5cm (P)",
                    "Alça: Corrente ônix 100cm",
                ],
            },
        ],
    },
    {
        category: "Bolsas Pequenas",
        slug: "bolsas-pequenas",
        products: [
            {
                name: "Bolsa Mocha",
                price: 120,
                desc: "Feita à mão com fio 100% poliéster. Forrada em tecido, possui alça em trançado espiral.",
                img: "https://images.unsplash.com/photo-1614179689702-355944cd0918?auto=format&fit=crop&w=600&q=80", // mock
                details: [
                    "Material: 100% Poliéster",
                    "Medidas: 20cm (L) x 15cm (A)",
                    "Alça: Trançado espiral 110cm",
                    "Fecho: Botão magnético interno",
                ],
            },
            {
                name: "Bolsa Lover",
                price: 264,
                desc: "Design exclusivo e contemporâneo, perfeito para composições chiques e minimalistas.",
                img: "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=600&q=80", // mock
                details: [
                    "Material: Fio de algodão sustentável",
                    "Medidas: 24cm (L) x 16cm (A) x 6cm (P)",
                    "Alça: Mão (15cm) + Ombro removível",
                    "Ferragens: Douradas com banho anti-oxidação",
                ],
            },
        ],
    },
    {
        category: "Bolsas Tote & Premium",
        slug: "bolsas-tote-premium",
        products: [
            {
                name: "Bolsa Tote Boêmia",
                price: 264,
                desc: "Espaçosa e versátil. Ideal para o dia a dia sem perder a elegância da trama artesanal.",
                img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80", // mock
                details: [
                    "Material: Fio rústico e couro ecológico",
                    "Medidas: 35cm (L) x 30cm (A) x 12cm (P)",
                    "Bolsos: 2 bolsos internos",
                    "Capacidade: Notebook até 13 polegadas",
                ],
            },
            {
                name: "Bolsa Cielo",
                price: 429,
                desc: "Nossa peça premium com acabamento impecável, fecho magnético e detalhes estruturados.",
                img: "https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?auto=format&fit=crop&w=600&q=80", // mock
                details: [
                    "Material: Fio náutico premium acetinado",
                    "Estrutura: Base rígida em acrílico",
                    "Medidas: 28cm (L) x 22cm (A) x 10cm (P)",
                    "Acompanha: Dust bag exclusiva Luzi Trame",
                ],
            },
        ],
    },
];
