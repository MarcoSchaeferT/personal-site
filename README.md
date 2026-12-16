# Personal site

Static personal portfolio and CV website for Marco Schäfer, built with Astro, Tailwind CSS, and daisyUI. Designed with an industry-first focus while keeping academic publications and research cleanly supported.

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

- `src/settings.ts`: profile, bio, CV PDF path, social links, GitHub Pages URL, base path, themes, and SEO defaults.
- `src/data/cv.ts`: experience, skills, education, and publications.
- `src/content/projects/`: Markdown project case studies (validated by `src/content.config.ts`).
- `src/content/BlogPosts/`: optional Markdown blog posts (the `Blog` nav item appears automatically once posts exist).
- `src/pages/`: page routes (`Home`, `Projects`, `CV`, `Research`, `Papers`, `Blog`), RSS, `robots.txt`, and the static search index.
- `src/components/` and `src/layouts/`: Astro components, search modal, and page layout.
- `src/styles/global.css`: Tailwind CSS and daisyUI (`emerald` and `dim` themes).

## Deployment

The site is configured for the GitHub Pages project path `/personal-site`. The deployment workflow in `.github/workflows/deploy.yml` runs **only when started manually** with `workflow_dispatch`; pushes do not publish the site. The CI workflow checks tests, lint, types, and production build on pushes and pull requests.

## Attribution

Originally based on [maiobarbero/astro_academia](https://github.com/maiobarbero/astro_academia), licensed under [MIT](LICENSE).
