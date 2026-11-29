---
title: "Example project: a guide to publishing"
date: 2026-11-28
summary: "A draft template explaining how to add an electronics, PCB design, or maker project."
tags: [Electronics, PCB design]
draft: true
# youtubeId: "YOUR_VIDEO_ID"
# repo: "https://github.com/jus-kim/YOUR_REPOSITORY"
# cover: "../../assets/YOUR_COVER_IMAGE.jpg"
---

This is an example draft, not a published project. Copy this file to start a new
project, give it a descriptive filename such as `bench-power-supply.md`, and
replace the example content with your own work. The filename becomes its URL:
`/projects/bench-power-supply/`.

## Frontmatter fields

The block between the `---` lines at the top is YAML frontmatter. It controls the
project's page, card, and placement on the site.

- **`title`** (required string): the project heading and card title.
- **`date`** (required date): the publication date in `YYYY-MM-DD` format. Projects
  appear newest first. Dates display in UTC so the day stays consistent.
- **`summary`** (required string): a short description for project cards and the
  page's search and social metadata.
- **`tags`** (array of strings, defaults to `[]`): categories used by the filter
  chips on the projects page. Reuse existing tag spellings to keep filters tidy.
- **`youtubeId`** (optional string): only the video ID, not the entire YouTube URL.
  For a URL like `https://www.youtube.com/watch?v=VIDEO_ID`, enter `VIDEO_ID`.
  Remove the `#` before this field and replace its value when your video is ready.
  The page loads the player only after the visitor presses Play.
- **`repo`** (optional URL): the complete HTTPS link to this project's source
  repository. Uncomment and replace the example, or leave it absent if there
  is no repository to share.
- **`cover`** (optional image): a relative path from this Markdown file to an image
  in `src/assets/`. Copy your image there, then uncomment the example and use its
  real filename. Astro processes the image for the card and project page.
- **`draft`** (boolean, defaults to `false`): keep `true` while writing. Drafts are
  visible in `npm run dev`, including their project pages, but are excluded from
  `npm run build`, the production projects grid and sitemap. Set this
  to `false` when the project is ready to publish.

## Write the project

Everything below the frontmatter is the Markdown body. Describe the problem,
your design decisions, the build, and the results. Use headings, lists, links,
images, and code blocks where they help someone follow your work. The page already
provides a title, date, tags, cover, video, and repository link when those fields
are present, so the body does not need to repeat them.

## Preview and publish

Run `npm run dev` and open this project's URL to preview the draft. When you are
ready, change `draft` to `false`, run `npm run check` and `npm run build`, and
deploy the resulting `dist/` directory.
