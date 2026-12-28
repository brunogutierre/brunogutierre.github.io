import type { Localized } from '../app/core/i18n/locale';
import type { IconName } from '../app/shared/icon/icon';

/** Kinds of link; each one has its own label and icon on the card. */
export type ProjectLinkKind = 'live' | 'package' | 'source';

/** Where a package is published; the card names it in the link label. */
export type PackageRegistry = 'npm' | 'Maven Central';

interface LinkBase {
  readonly url: string;
  /** Tells two links of the same kind apart, e.g. the front-end and back-end repositories. */
  readonly part?: Localized<string>;
}

export type ProjectLink =
  | (LinkBase & { readonly kind: Exclude<ProjectLinkKind, 'package'> })
  | (LinkBase & { readonly kind: 'package'; readonly registry: PackageRegistry });

export interface Project {
  /** Stable kebab-case id, used as the card anchor. */
  readonly id: string;
  readonly name: string;
  readonly icon: IconName;
  readonly summary: Localized<string>;
  readonly stack: readonly string[];
  readonly links: readonly ProjectLink[];
  /** Shown on the home page; keep it to three. */
  readonly featured?: boolean;
  readonly inProgress?: boolean;
  /** The older study project this one rewrites. */
  readonly rewriteOf?: { readonly name: string; readonly year: number; readonly url: string };
}

const GITHUB = 'https://github.com/brunogutierre';

/** Listed in this order, finished projects first. */
export const PROJECTS: readonly Project[] = [
  {
    id: 'advanced-sudoku',
    name: 'Advanced Sudoku',
    icon: 'grid',
    featured: true,
    summary: {
      en: 'A Sudoku for the browser that works offline, in four languages. Puzzles are graded by the techniques they need, and hints teach the next logical move.',
      'pt-BR':
        'Um Sudoku para o navegador que funciona offline, em quatro idiomas. Os jogos são graduados pelas técnicas que exigem, e as dicas ensinam o próximo passo lógico.',
      fr: 'Un Sudoku pour le navigateur qui fonctionne hors ligne, en quatre langues. Les grilles sont classées selon les techniques qu’elles demandent, et les indices enseignent le prochain coup logique.',
    },
    stack: ['Angular 22', 'Signals', 'Web Worker', 'PWA', 'Vitest', 'Playwright'],
    links: [
      { kind: 'live', url: 'https://brunogutierre.github.io/AdvancedSudoku/' },
      { kind: 'source', url: `${GITHUB}/AdvancedSudoku` },
    ],
    rewriteOf: { name: 'sudoku', year: 2021, url: `${GITHUB}/sudoku` },
  },
  {
    id: 'tessera',
    name: 'Tessera',
    icon: 'layers',
    featured: true,
    summary: {
      en: 'An Angular design system: 35 accessible components and three themes (Enterprise, Fintech and Care), each in light and dark. Built on design tokens and headless accessibility primitives, documented and tested in Storybook. The same tokens and styles also ship as a React package.',
      'pt-BR':
        'Um design system em Angular: 35 componentes acessíveis e três temas (Enterprise, Fintech e Care), cada um com modo claro e escuro. Feito sobre design tokens e primitivas de acessibilidade headless, documentado e testado no Storybook. Os mesmos tokens e estilos também saem como pacote React.',
      fr: 'Un design system Angular : 35 composants accessibles et trois thèmes (Enterprise, Fintech et Care), chacun en mode clair et sombre. Bâti sur des design tokens et des primitives d’accessibilité headless, documenté et testé dans Storybook. Les mêmes tokens et styles sont aussi publiés en paquet React.',
    },
    stack: [
      'Angular 22',
      'Design Tokens',
      '@angular/aria',
      'Angular CDK',
      'React',
      'Storybook',
      'Playwright',
    ],
    links: [
      { kind: 'live', url: 'https://brunogutierre.github.io/Tessera/' },
      {
        kind: 'package',
        registry: 'npm',
        url: 'https://www.npmjs.com/package/@brunogutierre/tessera',
        part: { en: 'Angular', 'pt-BR': 'Angular', fr: 'Angular' },
      },
      {
        kind: 'package',
        registry: 'npm',
        url: 'https://www.npmjs.com/package/@brunogutierre/tessera-react',
        part: { en: 'React', 'pt-BR': 'React', fr: 'React' },
      },
      { kind: 'source', url: `${GITHUB}/Tessera` },
    ],
  },
  {
    id: 'recordbridge',
    name: 'RecordBridge',
    icon: 'arrow-left-right',
    featured: true,
    summary: {
      en: 'A build plugin that generates TypeScript types and Angular services from Spring Boot controllers and Java records: sealed hierarchies become unions, and services get httpResource factories, typed errors and server-sent event streams. Published on Maven Central.',
      'pt-BR':
        'Um plugin de build que gera tipos TypeScript e serviços Angular a partir de controllers Spring Boot e records Java: hierarquias sealed viram unions, e os serviços ganham factories de httpResource, erros tipados e streams de server-sent events. Publicado no Maven Central.',
      fr: 'Un plugin de build qui génère des types TypeScript et des services Angular à partir des contrôleurs Spring Boot et des records Java : les hiérarchies sealed deviennent des unions, et les services reçoivent des factories httpResource, des erreurs typées et des flux server-sent events. Publié sur Maven Central.',
    },
    stack: ['Java 25', 'Spring Boot 4', 'Jackson 3', 'Gradle & Maven plugins', 'Angular 22'],
    links: [
      {
        kind: 'package',
        registry: 'Maven Central',
        url: 'https://central.sonatype.com/namespace/io.github.brunogutierre.recordbridge',
      },
      { kind: 'source', url: `${GITHUB}/RecordBridge` },
    ],
  },
  {
    id: 'atlasmtl',
    name: 'AtlasMTL',
    icon: 'map',
    summary: {
      en: 'An AI assistant for Montréal open data: ask a question in plain language, and a Claude agent calls typed PostGIS tools and streams the answer onto a map. Each answer has a cap on tool and model calls, and rate limits, daily budgets and an answer cache keep the cost bounded.',
      'pt-BR':
        'Um assistente com IA sobre os dados abertos de Montreal: você pergunta em linguagem natural, e um agente Claude chama ferramentas PostGIS tipadas e transmite a resposta para um mapa. Cada resposta tem um limite de chamadas de ferramentas e do modelo, e limites de uso, orçamentos diários e um cache de respostas mantêm o custo sob controle.',
      fr: 'Un assistant IA sur les données ouvertes de Montréal : posez une question en langage courant, et un agent Claude appelle des outils PostGIS typés et diffuse la réponse sur une carte. Chaque réponse a un plafond d’appels d’outils et de modèle, et des limites d’usage, des budgets quotidiens et un cache de réponses gardent le coût maîtrisé.',
    },
    stack: ['Java 25', 'Spring Boot 4', 'Spring AI', 'PostGIS', 'Angular 22', 'MapLibre'],
    links: [{ kind: 'source', url: `${GITHUB}/AtlasMTL` }],
  },
  {
    id: 'pokerol',
    name: 'PokeRol',
    icon: 'book-open',
    summary: {
      en: 'A multilingual Pokédex. The Angular app talks only to a Spring Boot backend-for-frontend, which turns PokeAPI data into ready-to-render JSON. The free server can take a minute to wake up.',
      'pt-BR':
        'Uma Pokédex multilíngue. O app Angular fala só com um backend-for-frontend em Spring Boot, que transforma os dados da PokeAPI em JSON pronto para exibir. O servidor gratuito pode levar um minuto para acordar.',
      fr: 'Un Pokédex multilingue. L’application Angular ne parle qu’à un backend-for-frontend Spring Boot, qui transforme les données de PokeAPI en JSON prêt à afficher. Le serveur gratuit peut mettre une minute à se réveiller.',
    },
    stack: ['Angular 22', 'Spring Boot 4', 'Java 25', 'Docker', 'Render'],
    links: [
      { kind: 'live', url: 'https://pokerol.onrender.com' },
      { kind: 'source', url: `${GITHUB}/PokeRol` },
    ],
    rewriteOf: { name: 'brunos-pokedex', year: 2021, url: `${GITHUB}/brunos-pokedex` },
  },
  {
    id: 'angular-mapper',
    name: 'AngularMapper',
    icon: 'braces',
    summary: {
      en: 'A type-safe Angular library that maps backend DTOs to frontend models and back, with RxJS operators and an HTTP interceptor. Published on npm.',
      'pt-BR':
        'Uma biblioteca Angular com tipagem forte que converte DTOs do backend em modelos do frontend e vice-versa, com operadores RxJS e um interceptor HTTP. Publicada no npm.',
      fr: 'Une bibliothèque Angular typée qui convertit les DTO du back-end en modèles front-end et inversement, avec des opérateurs RxJS et un intercepteur HTTP. Publiée sur npm.',
    },
    stack: ['Angular 22', 'TypeScript', 'RxJS', 'npm'],
    links: [
      {
        kind: 'package',
        registry: 'npm',
        url: 'https://www.npmjs.com/package/@brunogutierre/angular-mapper',
      },
      { kind: 'source', url: `${GITHUB}/AngularMapper` },
    ],
  },
  {
    id: 'tessera-themes',
    name: 'Tessera Themes',
    icon: 'sparkles',
    summary: {
      en: 'Seasonal themes for Tessera: Christmas, Halloween, Easter and Lunar New Year, in light and dark, with original illustrated decoration on every component. A separate package that extends the design system through its public styling API, without forking it, and keeps its accessibility checks.',
      'pt-BR':
        'Temas sazonais para o Tessera: Natal, Halloween, Páscoa e Ano-Novo Lunar, em modo claro e escuro, com decoração ilustrada original em todos os componentes. Um pacote separado que estende o design system pela sua API pública de estilos, sem fazer fork, e mantém as verificações de acessibilidade.',
      fr: 'Des thèmes saisonniers pour Tessera : Noël, Halloween, Pâques et Nouvel An lunaire, en mode clair et sombre, avec une décoration illustrée originale sur chaque composant. Un paquet séparé qui étend le design system par son API publique de styles, sans fork, et garde ses vérifications d’accessibilité.',
    },
    stack: ['Angular 22', 'CSS cascade layers', 'SVG', 'Storybook', 'axe'],
    links: [
      { kind: 'live', url: 'https://brunogutierre.github.io/TesseraThemes/' },
      { kind: 'source', url: `${GITHUB}/TesseraThemes` },
    ],
  },
  {
    id: 'tessera-showcase',
    name: 'Northvale Bank',
    icon: 'landmark',
    summary: {
      en: 'A demo digital bank in React, built only with the Tessera packages published on npm: overview, transactions, transfers and settings, in light and dark and right to left. Tested end to end with accessibility checks and Lighthouse budgets in CI.',
      'pt-BR':
        'Um banco digital de demonstração em React, feito só com os pacotes do Tessera publicados no npm: visão geral, transações, transferências e configurações, em modo claro e escuro e da direita para a esquerda. Testado de ponta a ponta, com verificações de acessibilidade e orçamentos de Lighthouse no CI.',
      fr: 'Une banque numérique de démonstration en React, bâtie uniquement avec les paquets Tessera publiés sur npm : aperçu, transactions, virements et paramètres, en mode clair et sombre et de droite à gauche. Testée de bout en bout, avec des vérifications d’accessibilité et des budgets Lighthouse en CI.',
    },
    stack: ['React 19', 'TypeScript', 'Vite', 'Tessera React', 'Playwright', 'axe'],
    links: [
      { kind: 'live', url: 'https://brunogutierre.github.io/TesseraShowcase/' },
      { kind: 'source', url: `${GITHUB}/TesseraShowcase` },
    ],
  },
  {
    id: 'hire-gts-quebec',
    name: 'Hiring through the Global Talent Stream',
    icon: 'book-open',
    summary: {
      en: 'A one-page guide, in English and French, for Quebec employers who want to hire a developer who already works here on a closed work permit: the Global Talent Stream steps, who does what, costs and timelines, each fact linked to its official source.',
      'pt-BR':
        'Um guia de uma página, em inglês e francês, para empresas do Québec que querem contratar um desenvolvedor que já trabalha aqui com permis de trabalho fechado: as etapas do Global Talent Stream, quem faz o quê, custos e prazos, cada fato com link para a fonte oficial.',
      fr: 'Un guide d’une page, en anglais et en français, pour les employeurs québécois qui veulent embaucher un développeur déjà ici avec un permis de travail fermé : les étapes du Volet des talents mondiaux, qui fait quoi, les coûts et les délais, chaque fait lié à sa source officielle.',
    },
    stack: ['Angular 22', 'Prerendering', '@angular/localize', 'Vitest'],
    links: [
      { kind: 'live', url: 'https://brunogutierre.github.io/hire-gts-quebec/' },
      { kind: 'source', url: `${GITHUB}/hire-gts-quebec` },
    ],
  },
  {
    id: 'simple-url',
    name: 'SimpleURL',
    icon: 'link',
    summary: {
      en: 'A URL shortener REST API with expiring links, 302 redirects, click statistics and RFC 9457 error responses.',
      'pt-BR':
        'Uma API REST para encurtar URLs, com links que expiram, redirecionamento 302, estatísticas de cliques e erros no formato RFC 9457.',
      fr: 'Une API REST de raccourcissement d’URL, avec des liens qui expirent, des redirections 302, des statistiques de clics et des erreurs au format RFC 9457.',
    },
    stack: ['Java 25', 'Spring Boot 4', 'JPA', 'JUnit'],
    links: [{ kind: 'source', url: `${GITHUB}/SimpleURL` }],
  },
  {
    id: 'bitpocket',
    name: 'BitPocket',
    icon: 'wallet',
    summary: {
      en: 'A study Bitcoin wallet for Android with layered security: biometric signing, spending limits, a miniscript vault with inheritance, a duress PIN that opens a decoy wallet, and coin control. Test networks only.',
      'pt-BR':
        'Uma carteira Bitcoin de estudo para Android com segurança em camadas: assinatura biométrica, limites de gasto, um cofre miniscript com herança, um PIN de coação que abre uma carteira de fachada e controle de moedas. Só em redes de teste.',
      fr: 'Un portefeuille Bitcoin d’étude pour Android avec une sécurité en couches : signature biométrique, limites de dépense, un coffre miniscript avec héritage, un code PIN de contrainte qui ouvre un portefeuille leurre et contrôle des pièces. Réseaux de test uniquement.',
    },
    stack: ['Kotlin', 'Jetpack Compose', 'Bitcoin Dev Kit', 'Miniscript', 'Android Keystore'],
    links: [{ kind: 'source', url: `${GITHUB}/BitPocket` }],
  },
  {
    id: 'personal-site',
    name: 'brunogutierre.github.io',
    icon: 'globe',
    summary: {
      en: 'This site. Angular prerenders it into static pages in three languages, and GitHub Actions deploys it with checks that keep the Android app links file online.',
      'pt-BR':
        'Este site. O Angular o pré-renderiza em páginas estáticas em três idiomas, e o GitHub Actions faz o deploy com verificações que mantêm no ar o arquivo de links do app Android.',
      fr: 'Ce site. Angular le pré-rend en pages statiques en trois langues, et GitHub Actions le déploie avec des vérifications qui gardent en ligne le fichier de liens de l’application Android.',
    },
    stack: ['Angular 22', 'Prerendering', '@angular/localize', 'GitHub Actions'],
    links: [{ kind: 'source', url: `${GITHUB}/brunogutierre.github.io` }],
  },
  {
    id: 'radar-vagas',
    name: 'Radar de Vagas',
    icon: 'briefcase',
    inProgress: true,
    summary: {
      en: 'A personal job radar for Canada. A daily GitHub Actions run collects openings from Job Bank and company career boards (Greenhouse, Lever, Ashby, SmartRecruiters) at employers with a record of hiring from abroad, scores them against each résumé without AI, and an Angular app tracks every application.',
      'pt-BR':
        'Um radar pessoal de vagas no Canadá. Uma execução diária no GitHub Actions coleta vagas do Job Bank e dos quadros de vagas das empresas (Greenhouse, Lever, Ashby, SmartRecruiters) em empregadores que já contrataram estrangeiros, avalia cada uma contra cada currículo sem IA, e um app Angular acompanha cada candidatura.',
      fr: 'Un radar d’emplois personnel pour le Canada. Une exécution quotidienne dans GitHub Actions collecte les offres du Guichet-Emplois et des pages carrières des entreprises (Greenhouse, Lever, Ashby, SmartRecruiters) chez des employeurs qui ont déjà embauché à l’étranger, les évalue selon chaque CV sans IA, et une application Angular suit chaque candidature.',
    },
    stack: ['Python', 'PostgreSQL', 'Supabase', 'GitHub Actions', 'Angular 22'],
    links: [{ kind: 'source', url: `${GITHUB}/radar-vagas-canada` }],
  },
  {
    id: 'mtg-to-rpg',
    name: 'MTG to RPG',
    icon: 'dices',
    inProgress: true,
    summary: {
      en: 'Turns Magic: The Gathering cards into tabletop RPG stats, with an Angular front end and a Python API that uses Gemini for the conversion.',
      'pt-BR':
        'Converte cartas de Magic: The Gathering em fichas de RPG de mesa, com um front-end Angular e uma API Python que usa o Gemini na conversão.',
      fr: 'Convertit les cartes de Magic : l’Assemblée en fiches de jeu de rôle, avec un front-end Angular et une API Python qui utilise Gemini pour la conversion.',
    },
    stack: ['Angular 22', 'Python', 'FastAPI', 'Gemini', 'MongoDB'],
    links: [
      {
        kind: 'source',
        url: `${GITHUB}/MTGtoRPGFront`,
        part: { en: 'front end', 'pt-BR': 'front-end', fr: 'front-end' },
      },
      {
        kind: 'source',
        url: `${GITHUB}/MTGtoRPGBack`,
        part: { en: 'back end', 'pt-BR': 'back-end', fr: 'back-end' },
      },
    ],
  },
];

/** The Android version of Advanced Sudoku, published by Alt Cozy Games. */
export const ANDROID_APP = {
  name: 'Advanced Sudoku',
  url: 'https://altcozygames.com/sudoku',
  summary: {
    en: 'Advanced Sudoku grew into an Android app, with rule variants, seasonal events and an Academy of techniques.',
    'pt-BR':
      'O Advanced Sudoku virou um app para Android, com variantes de regras, eventos sazonais e uma Academia de técnicas.',
    fr: 'Advanced Sudoku est devenu une application Android, avec des variantes de règles, des événements saisonniers et une Académie des techniques.',
  } satisfies Localized<string>,
} as const;
