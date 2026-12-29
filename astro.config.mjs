// @ts-check
import { defineConfig } from 'astro/config';

// Static site only. No third-party requests at runtime:
// fonts are self-hosted via @fontsource, images and audio are local files.
export default defineConfig({
  site: 'https://garhwal-archive.netlify.app',
  trailingSlash: 'ignore',
  build: {
    inlineStylesheets: 'auto'
  }
});
