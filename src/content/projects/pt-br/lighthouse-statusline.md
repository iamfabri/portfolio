---
title: Lighthouse Status Line
summary: Barra de status para o Claude Code que mostra o contexto e os limites de uso antes de eles acabarem.
kind: featured
order: 1
status: Código aberto (GPL-3.0).
image: ../../../assets/projects/lighthouse.png
imageNarrow: ../../../assets/projects/lighthouse-narrow.png
imageAlt: Barra de status Lighthouse em um terminal, com barras de contexto, sessão e uso semanal
imageCaption: Ilustração com dados de exemplo, do repositório do projeto.
links:
  - label: Código no GitHub
    url: https://github.com/iamfabri/lighthouse-statusline
---

Testada só no Windows 11.

## O problema

Trabalhando com uma ferramenta de código com IA (no meu caso, o Claude Code), a janela de contexto e os limites de uso podem acabar no meio de uma tarefa. A ideia é ver isso antes de acontecer.

## O que eu decidi

- O que aparece: data e hora, conta, duração e custo estimado da sessão, modelo, pasta, contexto e os limites de 5 horas e semanal, com o horário de renovação.
- O instalador faz uma cópia de segurança das configurações e muda só a entrada da barra.
- Roda no próprio computador e não faz chamadas de rede.
- O código é aberto, sob a GPL.

## Como a IA participou

Construí com IA. Eu defini o que mostrar, testei, ajustei e publiquei.

## O que ficou automático

- As barras ficam amarelas em 50% e vermelhas em 80%.
- O instalador faz a cópia de segurança e grava a configuração.
- O número semanal é compartilhado entre as sessões abertas, então duas janelas mostram o mesmo valor.
