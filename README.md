# New York World 2

Jogo de condução 3D em Nova Iorque, 1999, no browser. Funciona num computador com Chrome, Edge ou Firefox.

## Pôr online no GitHub Pages

1. Cria um repositório novo e público no GitHub.
2. Escolhe **Add file > Upload files** e arrasta **o que está dentro** desta pasta (o `index.html` tem de ficar na raiz). Carrega em **Commit changes**.
3. Vai a **Settings > Pages**, escolhe **Deploy from a branch**, depois `main` e `/ (root)`, e carrega em **Save**.
4. Passados um ou dois minutos o jogo fica em `https://O-TEU-NOME.github.io/NOME-DO-REPOSITORIO/`.

## Música do menu e da rádio

Falta o ficheiro `radio/the-mountain-80s.mp3`. Põe lá um MP3 com esse nome exato. Sem ele o jogo funciona, mas o menu fica sem música.

## Experimentar no computador

Abrir o `index.html` com dois cliques não funciona, porque o browser bloqueia o carregamento da cidade. Abre um terminal nesta pasta, corre `python -m http.server` e vai a `http://localhost:8000`.

## Jogar com amigos

Menu Servidores: escrevam todos o mesmo nome. A ligação é feita pelo Firebase (ficheiro `lib/fbshim.js`).


---
Usa [three.js](https://threejs.org) r128 (licença MIT, em `three-LICENSE.txt`).

## Instalar no ambiente de trabalho

1. Abre o link do site no Edge ou no Chrome.
2. Edge: menu ⋯ → Aplicações → Instalar este site como uma aplicação. Chrome: menu ⋮ → Transmitir, guardar e partilhar → Instalar página como app.
3. Marca a opção de criar atalho no ambiente de trabalho.
4. Dentro do jogo, F11 põe em ecrã inteiro.
