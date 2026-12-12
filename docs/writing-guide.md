# Writing a blog post (with SEO)

## Start a post

```sh
hugo new content blog/my-post-slug.md   # the file name becomes the URL: /blog/my-post-slug/
hugo server -D                           # preview drafts at http://localhost:1313
```

Set `draft: false` when it is ready. Drafts never deploy.

## What the site already does for every post

You do not need to touch these:

- `<title>`, meta description and a canonical URL.
- Open Graph and X/Twitter cards, so shared links show a title, a description and an image.
- JSON-LD `BlogPosting` data: headline, author, publish and update dates.
- A sitemap (`/sitemap.xml`), `robots.txt` and an RSS feed (`/blog/index.xml`).
- Update dates taken from git, so search engines see when a post really changed.
- `noindex` on drafts and the 404 page.
- Fast pages: no third-party scripts, self-hosted fonts and small CSS.

## Front matter checklist (the part you control)

| Field | Rule |
|---|---|
| `title` | Under about 60 characters. Put the main search phrase near the start. |
| `description` | 120–160 characters. Say what the reader learns. Search results and link previews show it. |
| file name / slug | Short, lowercase, hyphens: `llm-failover-circuit-breaker`, not `post-3`. Do not change it after publishing. |
| `keywords` | 3–6 phrases people would type into a search box. |
| `images` | One 1200×630 image for link previews (LinkedIn, X). |
| `canonicalURL` | Only when the post first appeared elsewhere, such as Medium or a company blog. Without it, the two copies compete in search. |

## Writing checklist

1. Choose one question the post answers. Use the words people would search for, in the title and in the first two sentences.
2. Give the answer early, then the detail.
3. Use `##` for sections and `###` for sub-sections. The page already has one H1 (the title).
4. Link to at least one of your older posts or projects, and to good outside sources.
5. Give every image alt text that describes it: `![Circuit breaker states: closed, open, half-open](breaker.png)`.
6. Show real code, numbers you are allowed to share, and what went wrong. Original detail ranks better than general advice.
7. When you update a post, change it properly. The update date comes from git.

## After you publish

1. **Once:** add the site to [Google Search Console](https://search.google.com/search-console). Use the "HTML tag" method and paste the code into `googleSiteVerification` in `hugo.toml`. Then submit `https://gurvinder-singh-yadav.github.io/sitemap.xml`. Do the same in Bing Webmaster Tools (it can import from Google).
2. **Each post:** in Search Console, use "URL inspection" on the new URL and choose "Request indexing".
3. Share the post where your readers are (LinkedIn, X, Hacker News, relevant communities). Links from other sites are what move a new site up.
4. After a few weeks, check Search Console's "Performance" report. It shows which searches find you. Write more on those topics.
