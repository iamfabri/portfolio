// Text of the contact and privacy pages.
import type { Lang } from './i18n';

export const email = 'contato.iamfabri@gmail.com';

const en = {
  contact: {
    title: 'Contact',
    intro: 'This site is always being reviewed and updated.',
    heading: 'Found a bug or a mistake?',
    detail: 'Tell me, and I will fix it as soon as I can. Say which page it is on and what looks wrong.',
    more: 'Questions and suggestions are welcome too.',
    copy: 'Copy',
    copied: 'Copied!',
  },
  privacy: {
    title: 'Privacy',
    updated: 'Last updated',
    date: '27 December 2026',
    statement: 'GitHub privacy statement',
    statementUrl: 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
    who: ['Who is responsible', 'The site is run by Fabrício Figueiredo (Fabri).'],
    does: 'What this site does',
    items: [
      'It does not ask you to sign up, log in or give personal data.',
      'It does not use cookies or advertising. To count visits, it uses Cloudflare Web Analytics, which receives technical data about the visit, such as the page, where the visitor came from, the country, the browser and the type of device.',
      'The theme button saves your choice only in your browser (local storage). It is not sent to anyone.',
    ],
    write: [
      'If you write to me',
      'I use your address and your message only to reply. They go through Gmail, a Google service. To see or delete what you sent me, ask at the same address.',
    ],
    hosting: ['Hosting', 'The site is hosted on GitHub Pages, and GitHub records the IP address of visitors for security reasons.'],
    links: ['Links to other sites', 'Some links lead to pages outside this site. There, each site’s own privacy rules apply.'],
    changes: ['Changes', 'If this changes, this page will be updated first.'],
  },
};

const pt: typeof en = {
  contact: {
    title: 'Contato',
    intro: 'Este site está em revisão constante e é sempre atualizado.',
    heading: 'Achou um erro ou um bug?',
    detail: 'Me avise, que corrijo o mais rápido possível. Diga em qual página está e o que parece errado.',
    more: 'Dúvidas e sugestões também são bem-vindas.',
    copy: 'Copiar',
    copied: 'Copiado!',
  },
  privacy: {
    title: 'Privacidade',
    updated: 'Última atualização',
    date: '27/12/2026',
    statement: 'Declaração de privacidade do GitHub',
    statementUrl: 'https://docs.github.com/pt/site-policy/privacy-policies/github-general-privacy-statement',
    who: ['Quem é o responsável', 'O site é mantido por Fabrício Figueiredo (Fabri).'],
    does: 'O que este site faz',
    items: [
      'Não pede cadastro, login nem dados pessoais.',
      'Não usa cookies nem anúncios. Para contar as visitas, usa o Cloudflare Web Analytics, que recebe dados técnicos do acesso, como a página, de onde a pessoa veio, o país, o navegador e o tipo de aparelho.',
      'O botão de tema salva a sua escolha só no seu navegador (armazenamento local). Ela não é enviada a ninguém.',
    ],
    write: [
      'Quando você me escreve',
      'Uso o seu endereço e a mensagem só para responder. Eles passam pelo Gmail, que é um serviço do Google. Para ver ou apagar o que você me mandou, peça pelo mesmo endereço.',
    ],
    hosting: ['Hospedagem', 'O site é hospedado no GitHub Pages, e o GitHub registra o endereço IP de quem visita, por motivos de segurança.'],
    links: ['Links para outros sites', 'Alguns links levam a páginas fora deste site. Nelas valem as regras de privacidade de cada um.'],
    changes: ['Mudanças', 'Se isso mudar, esta página será atualizada antes.'],
  },
};

export const info: Record<Lang, typeof en> = { en, 'pt-br': pt };
