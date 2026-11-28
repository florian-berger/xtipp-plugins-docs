import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import type * as Docs from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const githubUser = 'florian-berger';
const docsRepo = 'xtipp-plugins-docs';
const editUrl = `https://github.com/${githubUser}/${docsRepo}/tree/main/`;

/**
 * One docs instance per plugin, so each plugin gets its own sidebar, URL
 * prefix and (later) its own version history.
 */
const pluginDocs = (id: string): [string, Docs.Options] => [
  '@docusaurus/plugin-content-docs',
  {
    id,
    path: id,
    routeBasePath: id,
    sidebarPath: './sidebars.ts',
    editUrl,
  },
];

const config: Config = {
  title: 'xTIPP Plugins',
  tagline: 'Documentation for all of my plugins for xTIPP',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  // Served at the root of its own domain (GitHub Pages with a custom domain,
  // keep it in sync with static/CNAME).
  url: 'https://docs.xtipp.florian-berger.info',
  baseUrl: '/',
  organizationName: githubUser,
  projectName: docsRepo,
  trailingSlash: false,

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  // English is served at /, German at /de/. Translations live in i18n/de/.
  // Pages without a German translation fall back to the English text.
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de'],
    localeConfigs: {
      en: {label: 'English', htmlLang: 'en'},
      de: {label: 'Deutsch', htmlLang: 'de'},
    },
  },

  presets: [
    [
      'classic',
      {
        docs: false,
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [pluginDocs('oidc-login'), pluginDocs('rest-api')],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'xTIPP Plugins',
      logo: {
        alt: 'UltimateG4ming Logo',
        src: 'img/logo.webp',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docs',
          docsPluginId: 'oidc-login',
          position: 'left',
          label: 'OIDC Login',
        },
        {
          type: 'docSidebar',
          sidebarId: 'docs',
          docsPluginId: 'rest-api',
          position: 'left',
          label: 'REST API',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
        {
          type: 'dropdown',
          label: 'GitHub',
          position: 'right',
          items: [
            {label: 'OIDC Login', href: `https://github.com/${githubUser}/xtipp-oidc-login`},
            {label: 'REST API', href: `https://github.com/${githubUser}/xtipp-rest-api`},
            {type: 'html', value: '<hr class="dropdown-separator">'},
            {label: 'This documentation', href: `https://github.com/${githubUser}/${docsRepo}`},
          ],
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {label: 'OIDC Login', to: '/oidc-login'},
            {label: 'REST API', to: '/rest-api'},
          ],
        },
        {
          title: 'Community',
          items: [
            {label: 'Discord', href: 'https://ultgmng.de/discord'},
            {label: 'xTIPP', href: 'https://xcript.de/'},
          ],
        },
        {
          title: 'Issues',
          items: [
            {label: 'OIDC Login', href: `https://github.com/${githubUser}/xtipp-oidc-login/issues`},
            {label: 'REST API', href: `https://github.com/${githubUser}/xtipp-rest-api/issues`},
          ],
        },
      ],
      copyright: 'Copyright © Florian Berger. Built with Docusaurus.',
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['php', 'bash', 'json'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
