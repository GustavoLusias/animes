# Animes que o Shin já comentou

Site: https://shinanimes.github.io

Lista de todos os animes comentados nos Shorts do canal [Shin](https://www.youtube.com/@ShinPhinks), separados por gênero.

## Como a lista é atualizada

Os dados ficam em `dados/animes.json`. O Analista do Shin (no PC) confere o canal uma vez por dia e,
quando acha um Short público novo de um anime que ainda não está aqui, acrescenta o anime sozinho
(gêneros vindos do MyAnimeList pela API Jikan) e faz o commit.

Para mudar à mão: edite `dados/animes.json`. Cada anime tem:
`titulo`, `categoria` (seção), `generos`, `capa` (vazio = miniatura do Short), `opiniao`, `video`, `data`.
