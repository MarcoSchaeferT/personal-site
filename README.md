# Personal site

Local working copy of a static portfolio site based on [Astro Academia](https://github.com/maiobarbero/astro_academia) 2.0.0. It uses Astro, Tailwind CSS and daisyUI. The upstream update adds search across blog posts and papers, blog tags, tests and CI.

## Local development

Use Node.js 24 (see `.nvmrc`) and npm:

```sh
npm ci
npm run dev
```

Before committing, run:

```sh
npm test
npm run lint
npm run check
npm run build
```

The build writes the static site to `dist/`. Use `npm run preview` to inspect it locally. On Windows PowerShell with script execution disabled, use `npm.cmd` instead of `npm`.

## Project structure

- `src/settings.ts`: profile, social links, GitHub Pages URL, base path, themes and SEO defaults.
- `src/data/cv.ts`: CV, skills and publications.
- `src/content/BlogPosts/`: Markdown blog posts; `src/content.config.ts` validates their frontmatter.
- `src/pages/`: page routes, tag pages, RSS, robots.txt and the static search index.
- `src/components/` and `src/layouts/`: Astro components, search UI and page layout.
- `src/styles/global.css`: Tailwind and daisyUI with the `emerald` and `dim` themes.

## Deployment

The site is configured for the GitHub Pages project path `/personal-site`. The deployment workflow in `.github/workflows/deploy.yml` runs **only when started manually** with `workflow_dispatch`; pushes do not publish the site. The CI workflow checks tests, lint and types on pushes and pull requests. Configure GitHub Pages to use GitHub Actions when the site is ready to publish.

Before publishing, replace the template text and sample blog post, review links and images, and update the SEO defaults in `src/settings.ts`.

## Attribution

Based on [maiobarbero/astro_academia](https://github.com/maiobarbero/astro_academia), licensed under [MIT](LICENSE).
