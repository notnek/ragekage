import tailwindcss from '@tailwindcss/vite';

const siteTitle = 'Rage Kage, a collection of animated gifs';
const siteDescription = 'A collection of animated gifs curated by Kenton Glass';

export default defineNuxtConfig({
  modules: ['@nuxt/content', '@nuxt/eslint'],
  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      // Set here rather than in app.vue so error.vue (which replaces app.vue) gets it too.
      bodyAttrs: {
        class:
          'px-4 pt-6 pb-24 md:pt-24 bg-white text-gray-900 font-sans dark:bg-gray-900 dark:text-gray-100 text-lg leading-relaxed',
      },
      title: siteTitle,
      meta: [
        { name: 'description', content: siteDescription },
        { property: 'og:title', content: siteTitle },
        { property: 'og:description', content: siteDescription },
        { name: 'twitter:title', content: siteTitle },
        { name: 'twitter:description', content: siteDescription },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'mask-icon', href: '/pinned-tab.svg', color: '#00786F' },
      ],
    },
  },
  css: ['~/assets/css/main.css'],
  content: {
    experimental: {
      sqliteConnector: 'native',
    },
  },
  compatibilityDate: '2026-12-14',
  vite: {
    plugins: [tailwindcss()],
  },
  eslint: {
    config: {
      stylistic: {
        semi: true,
        quotes: 'single',
        commaDangle: 'always-multiline',
      },
    },
  },
});
