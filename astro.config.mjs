// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
const forCloudflare = process.env.DEPLOY_TARGET === 'cf';

export default defineConfig({
  site: forCloudflare ? 'https://marsden-plumbing.pages.dev' : 'https://brpetrov.github.io',
  base: forCloudflare ? undefined : '/marsden-plumbing',
  vite: {
    plugins: [tailwindcss()],
  },
});
