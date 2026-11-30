import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig(({ mode }) => {
  const pages = mode === 'github-pages'
  const siteUrl = pages ? new URL(process.env.PAGES_URL) : null

  return {
    base: siteUrl?.pathname ?? '/',
    build: { outDir: pages ? 'docs' : 'dist' },
    plugins: [
      react(),
      {
        name: 'share-image',
        transformIndexHtml() {
          return [{
            tag: 'meta',
            attrs: {
              property: 'og:image',
              content: siteUrl ? new URL('thumbnail.png', siteUrl).href : '/thumbnail.png',
            },
            injectTo: 'head',
          }]
        },
      },
    ],
  }
})
