# Fotografias a fornecer

Colocar os ficheiros em `img/` e preencher `src` e `alt` em `js/config.js`.
Exportar em JPG (ou WebP), qualidade ~80, sem ultrapassar ~300 KB cada. Usar a largura indicada (suficiente para ecrãs retina).
O `alt` descreve o que se vê (ex.: «Marco Lima no convés, com o mar atrás»), não o que a imagem «representa».
Usar apenas fotografias reais: do Marco, das viagens e dos projetos. Nada de bancos de imagens.

| Chave (config) | Onde aparece | Proporção | Largura | Que fotografia |
|---|---|---|---|---|
| `hero` | Abertura | 4:5 vertical | 1200 px | Marco a bordo, com o mar ou o navio visível. Deixar o rosto na metade superior (ajustar `focus`). |
| `amazonia` | Projeto Amazónia | 4:3 | 1200 px | Iberostar Grand Amazon ou Presidente Figueiredo. |
| `japao` | Projeto Japão | 4:3 | 1200 px | Celebrity Millennium ou o grupo em Tóquio. |
| `padel` | Projeto Cruise Padel (cartão) | 4:3 | 1200 px | Imagem de capa do Cruise Padel. |
| `padelJogos` | Caso Cruise Padel | 3:2 | 1500 px | Jogos em terra. |
| `padelGrupo` | Caso Cruise Padel | 3:2 | 1500 px | O grupo a bordo. |
| `ep0`, `ep1`, `ep2` | Diário de Bordo | 16:9 | 1280 px | Miniaturas dos três episódios. |
| *(ficheiro `img/partilha.jpg`)* | Pré-visualização ao partilhar o link | 1200×630 | 1200 px | Fotografia real do Marco. **Atualmente é um cartão provisório só com texto.** |
| `imprensa.fotografia` | Recurso para imprensa | livre | alta resolução | Retrato para divulgação. |

`focus` / `focusMobile` (ex.: `"50% 30%"`) decidem que parte da imagem fica visível quando é cortada: no telemóvel o corte é diferente do computador.
