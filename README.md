[![License: CC BY 4.0](https://img.shields.io/badge/License-CC%20BY%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)

# gurvinder-singh-yadav.github.io

Personal site of Gurvinder Singh Yadav, built with [Hugo](https://gohugo.io/) and a small theme in `themes/marker`.

## Run locally

```sh
brew install hugo          # Hugo 0.172.1 or newer (CI pins 0.172.1)
hugo server -D             # http://localhost:1313 (-D shows drafts)
```

## Where things live

| What | File |
|---|---|
| Name, intro, links, email | `data/profile.yaml` |
| Home "Selected work" | `data/highlights.yaml` |
| Work history | `data/work.yaml` |
| About page lists (Meesho work, stack, achievements, education) | `data/about.yaml` |
| About page bio | `content/about.md` |
| Projects | `content/projects/*.md` |
| Posts | `content/blog/*.md`. Start one with `hugo new content blog/<slug>.md`; see `docs/writing-guide.md` for SEO |
| Theme | `themes/marker/` |

## Deploy

Pushing to `main` runs `.github/workflows/hugo.yml`, which builds the site and deploys it to GitHub Pages.
