import { readdirSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Portrait pictures that exist (names without .webp), so the living portrait only requests those
// instead of asking for every face it knows and getting a 404 for each missing one.
// Read when the dev server or build starts: restart `npm run dev` after adding a picture.
const portraits = readdirSync('public/portrait')
  .filter((f: string) => f.endsWith('.webp'))
  .map((f: string) => f.slice(0, -5));

// GitHub Pages user site: served from the domain root.
export default defineConfig({
  base: '/',
  plugins: [react()],
  define: { __PORTRAITS__: JSON.stringify(portraits) },
});
