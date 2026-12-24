# Little Joy Toolbox

[Open the toolbox](https://andrewwant-learn.github.io/little-joy-toolbox/) · [Deployment history](https://github.com/AndrewWant-learn/little-joy-toolbox/actions/workflows/pages.yml)

The portal indexes independent projects. Each tool owns its source, documentation, issues, versions, downloads and optional website.

## Add a tool

Create a separate repository such as AndrewWant-learn/image-resizer. Use the same English slug for its local folder alongside little-joy-toolbox. Include a root README.md with setup, usage, examples and change history. The guide is displayed as plain text. Add a root tool.json like this:

```json
{
  "name": "Image Resizer",
  "category": "Images",
  "description": "Resize images locally.",
  "version": "0.1.0",
  "entry": "index.html",
  "website": "https://example.org/image-resizer/"
}
```

Omit optional fields that do not apply. The local entry is a relative file in the tool folder. The website is an independent HTTPS URL. An optional HTTPS download URL is used until a stable release exists.

## Publish and update

1. Push the tool's files to its own default branch. When ready for public listing, add the repository topic **little-joy-toolbox** on GitHub. Only public, non-archived, non-fork repositories owned by AndrewWant-learn with that topic are included. Remove the topic to unlist.
2. Update tool.json and README.md for each version. Publish a stable GitHub Release in that repository with a tag like v1.2.3 and attach installers. The latest stable release determines the displayed version and Download link. Before the first release, the catalog uses tool.json. Guides and descriptions follow the default branch.
3. The Publish toolbox workflow checks GitHub at minute 23 of each hour (UTC), on pushes to main and on manual dispatch. Scheduled runs may be delayed. A failed build leaves the last deployment in place. Check the workflow logs for invalid metadata or API errors. No cross-repository write token is required.

## Local use

With Node.js 22 or later, run `node build.mjs` here and open index.html, or double-click Open Toolbox.cmd on Windows. This reads sibling folders containing tool.json, including local drafts. It does not upload anything. Open the live website for the published catalog.

## Portal development

Edit template.html, run `node --test catalog.test.mjs`, then run `node build.mjs --pages` to generate .pages/index.html from GitHub. Only this public build is deployed. Do not commit generated files.
