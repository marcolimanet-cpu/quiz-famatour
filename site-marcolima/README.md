# marcolima.pt — site pessoal de Marco Lima

Site de uma página, estático (HTML + CSS + JS), sem dependências nem passo de compilação.
Fontes (Instrument Serif e Inter) incluídas em `fonts/`.

## Ver localmente
```bash
cd site-marcolima && python3 -m http.server 8000
```
Abrir http://localhost:8000. (Abrir `index.html` diretamente também funciona, mas o navegador bloqueia as fontes em `file://`.)

## Onde se edita cada coisa
- **Contactos, links, fotografias, vídeos, papel do Marco nos projetos, recursos de imprensa:** `js/config.js` (tudo comentado).
- **Textos:** `index.html`.
- **Cores, tipografia, espaçamentos:** variáveis no topo de `css/styles.css`.
- **Título, descrição e imagem de partilha:** `<head>` de `index.html` e `img/partilha.jpg`.
- **Que fotografia vai em cada espaço:** `docs/IMAGENS.md`.

## Antes de publicar
Ver a lista no fim da resposta de entrega / `docs/ANTES-DE-PUBLICAR.md`.
