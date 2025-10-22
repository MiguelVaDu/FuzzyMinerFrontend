// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';

import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  integrations: [react()],

  // Desactivar la barra de herramientas de desarrollo de Astro
  devToolbar: { enabled: false },

  vite: {
    plugins: [tailwindcss()]
  },

  adapter: vercel()
});