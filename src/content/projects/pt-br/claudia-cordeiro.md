---
title: Site da Claudia Cordeiro
summary: Site de um canal do YouTube, com um script que traz os vídeos novos do feed público.
kind: featured
order: 2
status: No ar.
image: ../../../assets/projects/claudia.png
imageAlt: Página inicial do site da Claudia Cordeiro, com o vídeo mais recente do canal
imageCaption: Captura da página no ar.
links:
  - label: Abrir o site
    url: https://iamfabri.com/claudia-cordeiro/
  - label: Código no GitHub
    url: https://github.com/iamfabri/claudia-cordeiro
---

## O problema

O site do canal precisa mostrar os vídeos novos sem ninguém editar nada.

## O que eu decidi

- Usar o feed público do YouTube, sem precisar de chave de API.
- Gravar os dados só quando algo mudou.
- Tratar feed quebrado ou vazio como erro. Assim ela aparece, em vez de passar em silêncio.

## Como funciona a atualização

- Um GitHub Action, programado para cada 6 horas, roda um script em Python que lê o feed.
- Os vídeos novos são separados em categorias pelo título.
- Se algo mudou, o Action grava os dados no repositório. Se o feed falha, a execução é marcada como erro.
