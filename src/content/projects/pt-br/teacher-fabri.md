---
title: Teacher Fabri
summary: Aulas de inglês explicadas em português, com exercícios corrigidos na hora.
kind: featured
order: 4
status: No ar, em fase inicial. A primeira aula é Verb to be; outras áreas aparecem como "em breve".
image: ../../../assets/projects/english.png
imageAlt: Página inicial do Teacher Fabri, em verde-escuro, com um caderno mostrando o verbo to be
imageCaption: Captura da página no ar.
links:
  - label: Abrir o site
    url: https://iamfabri.com/english/
  - label: Código no GitHub
    url: https://github.com/iamfabri/english
---

## O problema

Estudantes brasileiros que querem a aula explicada em português, com prática logo depois e sem cadastro.

## O que eu decidi

- Site estático em Astro e TypeScript: sem servidor, sem contas, sem rastreamento.
- Cada aula é um arquivo, conferido na hora de gerar o site: um campo digitado errado interrompe o processo.
- Base no inglês britânico, mostrando onde o americano é diferente.

## O que ficou automático

Cada push checa os tipos, roda os testes e só publica se tudo passar.
