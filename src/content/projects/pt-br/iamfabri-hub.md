---
title: Hub iamfabri.com
summary: Um único arquivo de conteúdo gera meu site em dois idiomas, com CI/CD no GitHub Actions.
kind: featured
order: 3
status: No ar.
image: ../../../assets/projects/hub.png
imageAlt: Página inicial do iamfabri.com, preta com letras verdes e uma lanterna ao lado do nome
imageCaption: Captura da página no ar.
links:
  - label: Abrir o site
    url: https://iamfabri.com
  - label: Código no GitHub
    url: https://github.com/iamfabri/iamfabri.github.io
---

## O problema

Meus jogos, projetos e canais precisavam de um endereço só, em inglês e em português, sem manter à mão duas cópias de cada página.

## O que eu decidi

- HTML, CSS e JavaScript puros. Um script pequeno em Node.js gera as páginas, sem nada para instalar.
- Todos os textos e cartões ficam em um arquivo de conteúdo, nos dois idiomas.
- Um endereço por idioma, para cada um poder ser compartilhado.
- As fontes ficam guardadas no próprio site.

## CI/CD com GitHub Actions

Cada push na branch principal dispara um pipeline no GitHub Actions:

1. **Build:** gera as páginas.
2. **Verificação:** confere se todos os links internos existem. Se falhar, nada é publicado.
3. **Deploy:** publica o site no GitHub Pages.
