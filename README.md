# jus.kim

Personal site for [juskim](https://www.youtube.com/@juskim): projects, about me, and gear. Built with [Astro](https://astro.build) and plain CSS, hosted on GitHub Pages.

## Development

Requires Node 24 (see `.node-version`).

```sh
npm ci
npm run dev      # local dev server
npm run check    # type check
npm run build    # static build to dist/
npm run preview  # serve the build
```

## Content

| What | Where |
| --- | --- |
| Name, tagline, socials | `src/data/site.ts` |
| About Me (`/about/`) and print resume | `src/data/resume.ts` |
| Links page | `src/data/links.ts` |
| PC and lab setups | `src/data/affiliate.ts` (images in `src/assets/affiliate/`) |
| Projects | `src/content/projects/*.md` |
| Theme tokens | `src/styles/global.css` |
| Menu, sound, transitions | `src/scripts/` |

### Adding a project

Copy `src/content/projects/example-project.md`, rename it (the filename becomes the URL), and set `draft: false`. The example documents every frontmatter field. Drafts show in `npm run dev` only.

## Deployment

Pushing to `main` builds and deploys the site to GitHub Pages with `.github/workflows/deploy.yml`. The custom domain is set under the repository's Settings → Pages.

## License

The code is licensed under the [MIT License](LICENSE). The content (text, resume, photos, logos, and videos) is © Justin Kim, all rights reserved. Product images belong to their respective owners.
