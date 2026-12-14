# Fotografias a fornecer

Colocar os ficheiros em `img/` e preencher `src` e `alt` em `js/config.js`.
Exportar em JPG (ou WebP), qualidade ~80, sem ultrapassar ~300 KB cada. Usar a largura indicada (suficiente para ecrãs retina).
O `alt` descreve o que se vê (ex.: «Marco Lima no convés, com o mar atrás»), não o que a imagem «representa».
Usar apenas fotografias reais: do Marco, das viagens e dos projetos. Nada de bancos de imagens.

| Chave (config) | Onde aparece | Proporção | Largura | Que fotografia |
|---|---|---|---|---|
| `hero` | Abertura | 4:5 vertical | 1200 px | **Já colocada** (`img/hero.jpg`). |
| `amazonia` | Projeto Amazónia | 4:3 | 900 px | **Já colocada** (`img/amazonia.jpg`, recorte da fotografia do Marco com a arara). Ideal: acrescentar uma do navio no rio. |
| `japao` | Projeto Japão | 4:3 | 900 px | **Já colocada** (`img/japao.jpg`, recorte de uma fotografia vertical). |
| `islandia` | Projeto Islândia | 4:3 | 1200 px | **Já colocada** (`img/islandia.jpg`). |
| `ilhasGregas` | Projeto Ilhas Gregas | 4:3 | 1000 px | **Já colocada** (`img/ilhas-gregas.jpg`). |
| `golfoPersico` | Projeto Golfo Pérsico | 4:3 | 900 px | **Já colocada** (`img/golfo-persico.jpg`, recorte de uma fotografia vertical). |
| `caraibas` | Projeto Caraíbas | 4:3 | 800 px | **Já colocada** (`img/caraibas.jpg`, recorte de uma fotografia vertical). |
| `padelJogos` | Caso Cruise Padel | 3:2 | 1500 px | Jogos em terra. |
| `realty` | Caso Realty ONE Group | 4:3 | 1400 px | **Já colocada** (`img/realty-one-group.jpg`). |
| `f1` | Caso Fórmula 1 em Abu Dhabi | 4:3 | 1400 px | **Já colocada** (`img/f1-abu-dhabi.jpg`). |
| `summitPrincipal` | Destaque Cruise Lovers Summit (foto grande) | 3:2 | 1500 px | **Já colocada** (`img/summit-premios-2025.jpg`, edição de 2025). |
| `summit1`, `summit2`, `summit3` | Destaque Cruise Lovers Summit (3 fotos pequenas) | 4:3 | 1000 px | **Já colocadas** (`img/summit-palestra.jpg`, `summit-painel.jpg`, `summit-palco.jpg`). A terceira é um recorte da mesma fotografia da principal. |
| `padelGrupo` | Caso Cruise Padel (foto principal) | 3:2 | 1500 px | **Já colocada** (`img/cruise-padel-grupo.jpg`). |
| `ep0` (Virgin, **já colocada**), `ep1` (Valletta, **já colocada**), `ep2` (preço «desde», **já colocada**) | Diário de Bordo | 4:3 | 1200 px | Miniaturas dos três episódios. |
| *(ficheiro `img/partilha.jpg`)* | Pré-visualização ao partilhar o link | 1200×630 | 1200 px | Fotografia real do Marco. **Atualmente é um recorte da fotografia da abertura.** |
| `imprensa.fotografia` | Recurso para imprensa | livre | alta resolução | Retrato para divulgação. |

`focus` / `focusMobile` (ex.: `"50% 30%"`) decidem que parte da imagem fica visível quando é cortada: no telemóvel o corte é diferente do computador.

Nota: o espaço `padelJogos` fica escondido enquanto não houver fotografia (aparece sozinho quando `src` for preenchido).
