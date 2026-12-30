# Recovered web distribution — pending asset import

The exact extracted web directory is present in the separately supplied GB Admin recovery archive.

This GitHub staging import intentionally does not include the minified JavaScript bundle, CSS bundle, font files, service worker or PWA raster icons yet. Copy the complete web directory from the recovery archive into this folder before running npm run build. The build script fails with a specific missing-asset message until web/index.html is present.
