// ============================================================
//  LISTA DE ANIMES DO SHIN
//  Para adicionar um anime novo, copie um bloco { ... } abaixo,
//  cole no topo da lista e troque os textos. Só isso.
//
//  categoria: a seção onde ele aparece (Romance, Fantasia, Ação...)
//  generos:   etiquetas extras (servem pro filtro)
//  capa:      imagem dentro da pasta img/
//  video:     link do Short no YouTube
//  (se não tiver capa, usa a miniatura do próprio Short)
//  data:      quando o vídeo saiu (ano-mês-dia)
// ============================================================

const SITE = {
  nome: "Shin",
  titulo: "Animes que o Shin já comentou",
  descricao: "Todo anime que eu já falei em vídeo fica aqui, separado por gênero. Achou um que te interessou? Clica e vê o Short.",
  youtube: "https://www.youtube.com/@ShinPhinks/shorts",
  tiktok: "",                                      // opcional, quando tiver
};

const ANIMES = [
  {
    titulo: "Fuufu Ijou, Koibito Miman",
    categoria: "Romance",
    generos: ["Romance", "Comédia", "Escolar"],
    capa: "",
    opiniao: "Pra passar de ano, você tem que morar junto com uma garota e fingir que é casado. A ideia é absurda, mas o romance é muito gostoso de acompanhar. E a cena do joelho...",
    video: "https://www.youtube.com/shorts/YbEIJ_wQWMs",
    data: "2026-12-22",
  },
  {
    titulo: "Welcome to the Outcast's Restaurant",
    categoria: "Fantasia",
    generos: ["Fantasia", "Ação", "Culinária"],
    capa: "",
    opiniao: "Uma joia perdida. O Dennis foi expulso da guilda, abre um restaurante com a Ateliê... e ninguém ali sabe que ele é forte pra caramba.",
    video: "https://www.youtube.com/shorts/E9UcmY9oRUc",
    data: "2026-12-21",
  },
  {
    titulo: "Smoking Behind the Supermarket with You",
    categoria: "Romance",
    generos: ["Romance", "Comédia", "Slice of life", "Adulto"],
    capa: "img/fumante.jpg",
    opiniao: "Quase dropei esse anime... e que bom que não. Um cara cansado do trabalho, uma atendente de supermercado e um cigarro nos fundos do mercado.",
    video: "https://www.youtube.com/shorts/UxwfcRq-RUY",
    data: "2026-12-20",
  },
];
