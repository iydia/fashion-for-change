import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
    // Canonical origin; deployed as a fully static site to GitHub Pages.
    site: 'https://fashionforchange.com',
    vite: {
        plugins: [tailwindcss()]
    }
});
