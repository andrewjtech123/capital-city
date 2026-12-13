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
          { label: 'Métro map', slug: 'metro' },
          { label: 'Woodlands visitor map', slug: 'woodlands-map' },
          { label: 'Music', slug: 'music' },
        ] },
        { label: 'People', items: [
          { label: 'Enabler Records artist roster', slug: 'artists' },
          { label: 'Characters', autogenerate: { directory: 'characters' } },
          { label: 'Artist profiles', collapsed: true, autogenerate: { directory: 'artists' } },
        ] },
        { label: 'Places', autogenerate: { directory: 'locations' } },
        { label: 'Groups', autogenerate: { directory: 'groups' } },
        { label: 'Issue guide', items: [
          { label: 'All issues', slug: 'issues' },
          { label: 'Free sampler: No Backup', slug: 'issues/no-backup' },
          { label: 'Volume One', items: [
            { label: "1. No Backup (complete issue)", slug: 'issues/volume-one-issue-one' },
            { label: "2. The Truth Is Trending", slug: 'issues/the-truth-is-trending' },
            { label: "3. Everybody’s Watching", slug: 'issues/everybodys-watching' },
            { label: "4. We Do", slug: 'issues/we-do' },
            { label: "5. Everybody Home", slug: 'issues/everybody-home' },
          ] },
          { label: 'Volume Two', items: [
            { label: "1. Missing Gear", slug: 'issues/missing-gear' },
            { label: "2. The First Lead", slug: 'issues/the-first-lead' },
            { label: "3. Status Update", slug: 'issues/status-update' },
            { label: "4. House Call", slug: 'issues/house-call' },
          ] },
          { label: 'Volume Three', items: [
            { label: "1. The Anxious Population", slug: 'issues/the-anxious-population' },
          ] },
        ] },
        { label: 'Songs', autogenerate: { directory: 'songs' } },
      ],
    }),
  ],
});
