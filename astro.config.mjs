import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import { fileURLToPath } from 'node:url';

const base = '/cat-companion';

export default defineConfig({
  site: 'https://sonettogu14.github.io',
  base,
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'CAT Companion',
      description:
        'Extra, bilingual material for the game development and XR modules at XJTLU (CAT105TC / CAT204TC / CAT207TC).',
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        zh: { label: '简体中文', lang: 'zh-CN' },
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/SonettoGu14/cat-companion',
        },
      ],
      editLink: {
        baseUrl: 'https://github.com/SonettoGu14/cat-companion/edit/main/',
      },
      lastUpdated: true,
      plugins: [starlightLinksValidator({ errorOnRelativeLinks: false })],
      customCss: ['./src/styles/custom.css'],
      head: [{ tag: 'script', attrs: { src: `${base}/views.js`, defer: true } }],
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
          label: 'XR',
          translations: { 'zh-CN': 'XR' },
          items: [{ slug: 'xr' }],
        },
        { slug: 'glossary' },
        { slug: 'reference' },
      ],
    }),
  ],
  vite: {
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
  },
});
