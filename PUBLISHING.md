# Publishing The Grid v1.0.0

1. Create a public GitHub repository, suggested name `the-grid`. Upload the contents of this archive to its root.
2. Add the repository topic `spicetify-themes` in the About settings.
3. Enable GitHub Pages under Settings > Pages, deploy from the default branch, root directory.
4. Once Pages is live, add an `include` array to manifest.json containing the actual public Pages URL for theme.js (for example, `https://YOUR-USERNAME.github.io/the-grid/theme.js`). Do not use a GitHub raw URL. The supplied manifest intentionally omits include until the real URL is known.
5. Confirm the URL serves JavaScript and test installing the theme from Marketplace in a clean Spotify setup. Check all six schemes, playback, console, and uninstall.
6. Replace the scheme placeholders in preview/ with release screenshots using grid.png, clu.png, rinzler.png, quorra.png, ares.png, and sierra.png. The Marketplace preview uses preview/rinzler.png. Confirm rights to redistribute screenshot and bundled assets; select a source license before public release.
7. Create GitHub release/tag `v1.0.0` and attach the theme ZIP if desired.

Marketplace guide: https://github.com/spicetify/marketplace/wiki/Publishing-to-Marketplace

The repository owner is used as author by default. No separate fullscreen extension is published.
