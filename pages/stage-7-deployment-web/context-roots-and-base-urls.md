---
title: "Context roots and base URLs"
keywords: context root, base URL, path, baseurl, relative links, Jekyll, deployment path
summary: Learn how the path after a domain, the context root, changes where a site or app lives and how its links must be written.
---

# Context roots and base URLs

**Status:** Stage 7, lesson 3.

## Learning objectives

- define a context root and a base URL;
- explain why one site can live at `example.org/` while another lives at `example.org/app/`; and
- write links that still work after the site moves to a new path.

## Prerequisites

- [Subdomains and DNS records]({{ "/pages/stage-7-deployment-web/subdomains-and-dns.html" | relative_url }})

## Concept explanation

A web address has parts:

```text
https://school.example.org/classes/math/week-3.html?lang=ta#notes
\___/   \______________/ \______________________/ \_______/ \___/
scheme      host                  path           query    fragment
```

The **context root** is the part of the path that identifies where an application starts. Here it could be `/` (the root of the host) or `/classes/` (a sub-folder).

Some hosts serve everything from the root of a subdomain. Others serve a project under a sub-folder. For example, a GitHub Pages project site from a repository called `school-site` is usually at:

```text
https://your-user.github.io/school-site/
```

Here the **base URL** is `/school-site/`. Every link that starts with `/` must include it, or it goes to the wrong place. A custom domain at the root usually has base URL `/`.

## Relative and absolute links

- **Absolute path:** `/about.html` means "from the root of the host". It breaks when the base URL is `/school-site/`.
- **Relative path:** `about.html` means "next to this page". It keeps working when the folder moves, but it can break if the page sits in a sub-folder.
- **Jekyll** solves this with a filter: `{{ "/about.html" | relative_url }}` adds the configured `baseurl` to the path.

## Small hands-on example

A small Python check that builds links for two different base URLs:

```python
def build_url(base: str, path: str) -> str:
    return base.rstrip("/") + "/" + path.lstrip("/")


for base in ["/", "/school-site"]:
    print(build_url(base, "/about.html"))
```

```text
/about.html
/school-site/about.html
```

Changing only the base value moves every link. That is why the base belongs in one configuration setting, not copied into each page.

## Context roots for applications

Dynamic apps add routes such as `/api/teachers`. Behind a reverse proxy, the app may need to know its public prefix, for example `/verify`, so that redirects and generated links are correct. Set this once in configuration and test it from a browser.

## Common mistakes

- Hard-coding `/` in links on a project site that lives under `/repo-name/`.
- Changing the base URL but forgetting images, CSS, and JavaScript paths.
- Moving a site without redirecting the old address, which breaks bookmarks and search results.

## Checkpoint

Your site is moved from `example.org/` to `example.org/school/`. List three things you must change or test, and explain why.

## Responsible-use note

Redirect old addresses instead of deleting them, so people who saved a link still reach the right page.

## References

- [Jekyll: Configuration, baseurl](https://jekyllrb.com/docs/configuration/options/)
- [MDN: URL structure](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Creating_hyperlinks)
