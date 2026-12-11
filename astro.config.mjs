import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://yunusemrekayadev.github.io',
  base: '/plain-civic',
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
