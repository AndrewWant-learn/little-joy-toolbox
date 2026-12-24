# Little Joy Toolbox

This repository is the portal only. Keep every tool in its own sibling folder and independent GitHub repository. Never copy application sources, packages or submodules into the portal.

Use English project names, filenames, UI and guides. Follow README.md for the public topic, metadata and per-tool vX.Y.Z release contract. Never publish private data or credentials.

Edit template.html and catalog.mjs for catalog changes. Run node --test catalog.test.mjs and node build.mjs. Verify the public build with node build.mjs --pages. Generated HTML stays untracked. Pushing main publishes GitHub Pages. Check the deployment and live site.
