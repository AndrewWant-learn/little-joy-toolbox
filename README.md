# Little Joy Toolbox

[Open the live toolbox](https://andrewwant-learn.github.io/little-joy-toolbox/)

A personal collection of small apps, utilities and design projects. Each project has its own folder, guide and release history.

## Open the library

Download and extract the repository. Open **little-joy-toolbox/index.html** in a browser. On Windows, double-click **Open Toolbox.cmd** in that folder to refresh the catalog first if Node.js is installed. The HTML works offline. Downloads require a connection.

Search for a project, choose **Guide** for instructions, then **Open** for a local file or **Download** for a release. Desktop apps may require a separate installation.

## Add a project

Create a top-level folder such as `image-resizer`. Use English names throughout. Add a `tool.json` like this example:

```json
{
  "name": "Image Resizer",
  "category": "Images",
  "description": "Resize images in a browser.",
  "version": "0.1.0",
  "entry": "index.html"
}
```

Use an optional relative `entry` for a web page or viewable file. An optional `download` must be a real HTTPS link to a published asset. Omit both for a design with only documentation.

Add a `README.md` with requirements, setup, usage, an example, output location and version history. The catalog displays this file as plain text. Avoid private data in published guides.

From the repository root, use Node.js 22 or later:

```sh
node little-joy-toolbox/build.mjs
node little-joy-toolbox/build.mjs --check
```

Commit the project and refreshed catalog together. Edit `little-joy-toolbox/template.html` for library UI changes. The generated HTML is the tool list. GitHub Actions checks that it stays current.

## Release one tool

1. Update that project's version and guide. Use a patch for a fix, a minor version for a compatible feature and a major version for a breaking change. The toolbox has a separate version.
2. Test the tool, build its package and refresh the catalog. Commit the changes.
3. Tag the tested commit with the folder name and version, for example `image-resizer-v0.2.0`. Publish a GitHub Release with that tag, release notes and an asset such as `image-resizer-0.2.0-windows-x64.zip`. Keep older releases available.
4. Copy the verified asset URL into `download`, rebuild and commit the updated catalog. A self-hosted HTTPS URL also works.

## Hosting

Each push to main rebuilds the GitHub Pages site from project metadata and guides. To publish a web tool, put its assets in its own public/ folder and set entry to public/index.html. Local-only entries are hidden on the website. The entire repository is public. Never commit secrets or private files.

Run `node little-joy-toolbox/build.mjs --pages` from a clean checkout to preview the deployment files in .pages/. The build requires that folder to be absent to avoid including stale assets. Upload release packages separately.
