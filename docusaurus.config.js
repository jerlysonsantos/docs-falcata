// @ts-check

import { themes as prismThemes } from "prism-react-renderer";

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "Falcata",
  tagline: "Compartilhamento de arquivos P2P que começa pela rede local",
  favicon: "img/logo.svg",

  future: {
    v4: true,
  },

  url: "https://jerlysonsantos.github.io",
  baseUrl: "/docs-falcata/",

  organizationName: "jerlysonsantos",
  projectName: "docs-falcata",
  trailingSlash: false,

  onBrokenLinks: "throw",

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
          editUrl: "https://github.com/jerlysonsantos/docs-falcata/tree/main/",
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
            href: "https://github.com/jerlysonsantos/falcata",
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
