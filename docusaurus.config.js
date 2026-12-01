// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import { themes as prismThemes } from "prism-react-renderer";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "Falcata",
  tagline: "Compartilhamento de arquivos P2P que começa pela rede local",
  favicon: "img/logo.svg",

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: "https://jerlysonsantos.github.io",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/docs-falcata/",

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "jerlysonsantos", // dono do repositório
  projectName: "docs-falcata", // nome do repositório
  trailingSlash: false,

  onBrokenLinks: "throw",

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "pt-BR",
    locales: ["pt-BR"],
  },

  markdown: {
    mermaid: true,
  },
  themes: ["@docusaurus/theme-mermaid"],

  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: "./sidebars.js",
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl: "https://github.com/jerlysonsantos/docs-falcata/tree/main/",
        },
        blog: {
          blogTitle: "Novidades",
          blogSidebarTitle: "Posts recentes",
          showReadingTime: true,
          feedOptions: {
            type: ["rss", "atom"],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl: "https://github.com/jerlysonsantos/docs-falcata/tree/main/",
          // Useful options to enforce blogging best practices
          onInlineTags: "warn",
          onInlineAuthors: "warn",
          onUntruncatedBlogPosts: "warn",
        },
        theme: {
          customCss: "./src/css/custom.css",
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: "dark",
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: "Falcata",
        logo: {
          alt: "Logo do Falcata",
          src: "img/logo.svg",
        },
        items: [
          {
            type: "docSidebar",
            sidebarId: "tutorialSidebar",
            position: "left",
            label: "Documentação",
          },
          { to: "/blog", label: "Novidades", position: "left" },
          { to: "/sobre", label: "Sobre", position: "left" },
          {
            href: "https://github.com/jerlysonsantos/docs-falcata",
            label: "GitHub",
            position: "right",
          },
        ],
      },
      footer: {
        style: "dark",
        links: [
          {
            title: "Documentação",
            items: [
              { label: "Visão geral", to: "/docs/intro" },
              { label: "Instalação", to: "/docs/guia-do-usuario/instalacao" },
              { label: "Arquitetura", to: "/docs/arquitetura/visao-geral" },
            ],
          },
          {
            title: "Projeto",
            items: [
              { label: "Novidades", to: "/blog" },
              { label: "Sobre", to: "/sobre" },
              {
                label: "GitHub",
                href: "https://github.com/jerlysonsantos/docs-falcata",
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Jerlyson Santos e Igor Batista – IFAL. Feito com Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ["bash", "powershell", "json", "rust"],
      },
    }),
};

export default config;
