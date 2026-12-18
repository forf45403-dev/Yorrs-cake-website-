# Yours Cake V13 — modular prototype
Open index.html in a browser with internet access for Three.js 0.170 CDN. No build required. menu.html is unchanged from V12.

Source: src/ui.js (selection), geometry.js (organic meshes), materials.js (canvas textures), toppings.js (flavour decorations), models.js (category builders), viewer.js (render loop). data.js holds the existing catalogue. Run `node tests/check.cjs` and `node --check src/viewer.js` for basic checks.

This is a procedural prototype, not a photogrammetry or Meshy asset collection. No GLB assets are included. Live 3D rendering could not be verified in the build environment because the external CDN was unavailable. Keep V12 as backup.

V14: change demo WhatsApp number in config.js. Twenty distinct fruit images added. Repeated images in other categories replaced by photo-pending cards where detected. Browser rendering not tested.
