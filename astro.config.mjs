import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://andrewjtech123.github.io',
  base: '/capital-city',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Capital City Atlas',
      description: 'The reader’s guide to Andrew vs. the Enabler.',
      favicon: '/atlas-mark.svg',
      customCss: ['./src/styles/atlas.css'],
      sidebar: [
        { label: 'Start here', items: [
          { label: 'Welcome', link: '/' },
          { label: 'Reading order', slug: 'reading-order' },
          { label: 'Explore the map', slug: 'map' },
          { label: 'Music', slug: 'music' },
        ] },
        { label: 'People', items: [
          { label: 'Enabler Records artist roster', slug: 'artists' },
          { label: 'Characters', autogenerate: { directory: 'characters' } },
          { label: 'Artist profiles', collapsed: true, autogenerate: { directory: 'artists' } },
        ] },
        { label: 'Places', autogenerate: { directory: 'locations' } },
        { label: 'Issue guide', autogenerate: { directory: 'issues' } },
        { label: 'Songs', autogenerate: { directory: 'songs' } },
      ],
    }),
  ],
});
