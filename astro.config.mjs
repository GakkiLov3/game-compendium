import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';

const base = '/game-compendium';
const langRedirect = readFileSync(
  new URL('./src/scripts/lang-redirect.js', import.meta.url),
  'utf8',
);

export default defineConfig({
  site: 'https://gakkilov3.github.io',
  base,
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: '游戏百科',
      description:
        'A bilingual, broad-first reference for game design and game development: what a thing is, which directions it opens, and where to go next.',
      logo: {
        light: './src/assets/logo-light.svg',
        dark: './src/assets/logo-dark.svg',
        alt: '游戏百科',
      },
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        zh: { label: '简体中文', lang: 'zh-CN' },
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/GakkiLov3/game-compendium',
        },
      ],
      editLink: {
        baseUrl: 'https://github.com/GakkiLov3/game-compendium/edit/main/',
      },
      lastUpdated: true,
      plugins: [starlightLinksValidator({ errorOnRelativeLinks: false })],
      customCss: ['./src/styles/custom.css'],
      head: [
        { tag: 'script', attrs: { src: `${base}/views.js`, defer: true } },
        { tag: 'script', content: langRedirect },
        {
          tag: 'link',
          attrs: {
            rel: 'license',
            href: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
          },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'icon',
            type: 'image/png',
            sizes: '32x32',
            href: `${base}/favicon-32.png`,
          },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'apple-touch-icon',
            sizes: '180x180',
            href: `${base}/apple-touch-icon.png`,
          },
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image',
            content: `https://gakkilov3.github.io${base}/og.jpg`,
          },
        },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
        {
          tag: 'meta',
          attrs: {
            name: 'twitter:image',
            content: `https://gakkilov3.github.io${base}/og.jpg`,
          },
        },
      ],
      sidebar: [
        { slug: 'index' },
        { slug: 'start/scope' },
        {
          label: 'Maths',
          translations: { 'zh-CN': '数学基础' },
          items: [{ slug: 'maths' }, { slug: 'maths/vectors-and-dot-product' }],
        },
        {
          label: 'Shaders',
          translations: { 'zh-CN': '着色器' },
          items: [{ slug: 'shaders' }, { slug: 'shaders/what-happens-in-a-shader' }],
        },
        {
          label: 'Design',
          translations: { 'zh-CN': '设计' },
          items: [{ slug: 'design' }, { slug: 'design/core-loop' }],
        },
        {
          label: 'Narrative',
          translations: { 'zh-CN': '叙事手法' },
          items: [
            { slug: 'narrative' },
            {
              label: 'Narrative structure',
              translations: { 'zh-CN': '叙事结构' },
              items: [
                { slug: 'narrative/mcguffin' },
                { slug: 'narrative/hero-journey' },
                { slug: 'narrative/high-concept' },
              ],
            },
            {
              label: 'Worldbuilding',
              translations: { 'zh-CN': '世界观' },
              items: [
                { slug: 'narrative/worldbuilding' },
                { slug: 'narrative/worldbuilding/high-fantasy' },
                { slug: 'narrative/worldbuilding/cyberpunk' },
                { slug: 'narrative/worldbuilding/lovecraftian' },
              ],
            },
          ],
        },
        {
          label: 'Production',
          translations: { 'zh-CN': '制作' },
          items: [
            { slug: 'production' },
            { slug: 'production/scope' },
            { slug: 'production/vertical-slice' },
          ],
        },
        {
          label: 'XR',
          translations: { 'zh-CN': 'XR' },
          items: [{ slug: 'xr' }],
        },
        { slug: 'glossary' },
        { slug: 'reference' },
        { slug: 'license' },
      ],
    }),
  ],
  vite: {
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
  },
});
