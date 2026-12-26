export default defineNuxtConfig({
  compatibilityDate: '2025-03-01',
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  app: {
    baseURL: process.env.NUXT_APP_BASE_URL || '/',
    head: {
      htmlAttrs: { lang: 'en' },
      script: [
        {
          innerHTML:
            "try{var t=localStorage.getItem('portfolio-theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){console.warn('Theme preference storage is unavailable.',e)}",
        },
      ],
      title: 'Nguyen Minh Hieu — Full-stack Developer',
      link: [
        { rel: 'icon', type: 'image/png', href: '/logo-hiu-portfolio.png' },
        { rel: 'apple-touch-icon', href: '/logo-hiu-portfolio.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap',
        },
      ],
    },
  },
  tailwindcss: { cssPath: '~/assets/css/main.css', configPath: 'tailwind.config.ts' },
  typescript: { strict: true, typeCheck: true },
  experimental: { payloadExtraction: false },
  nitro: { preset: 'static' },
  appConfig: {
    portfolio: {
      email: 'nguyenminhhieuuuu.18@gmail.com',
      baseUrl: '/',
    },
  },
})
