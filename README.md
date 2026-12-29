# Currículo

Conteúdo em `data/`, visual em `layouts/`. O resultado sai em `docs/`.

- **Mudar informação:** edite `data/pt.json` e `data/en.json` (padrão JSON Resume) e rode `node build.mjs`.
- **Mudar a landing:** edite `layouts/landing.mjs`. As cores ficam em `:root`.
- **Novo layout de PDF/DOCX:** copie `layouts/ats.mjs` para `layouts/outro.mjs` e rode `node build.mjs --layout=outro`.
- **Só a landing:** `node build.mjs --html`.

Precisa de Node 20.11+, Chrome e LibreOffice, sem `npm install`.
## Publicar no GitHub Pages

1. Rode `node build.mjs` e envie o repositório para o GitHub, com a pasta `docs/`.
2. No repositório, abra Settings > Pages, escolha "Deploy from a branch", o branch `main` e a pasta `/docs`.

Para atualizar o site, edite `data/`, rode o build e faça o push.
