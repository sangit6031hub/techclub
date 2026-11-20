---
title: "Static website hosting: GitHub Pages and cloud buckets"
keywords: static site, GitHub Pages, custom domain, HTTPS, S3, cloud storage, bucket, CDN, Cloudflare, Netlify
summary: Publish a site made of HTML, CSS, and JavaScript files using GitHub Pages or a cloud storage bucket, with a custom domain.
---

# Static website hosting: GitHub Pages and cloud buckets

**Status:** Stage 7, lesson 4.

## Learning objectives

- explain what a static site is and what it cannot do alone;
- publish one with GitHub Pages and with a cloud bucket; and
- add a custom domain and HTTPS to either.

## Prerequisites

- [Context roots and base URLs]({{ "/pages/stage-7-deployment-web/context-roots-and-base-urls.html" | relative_url }})
- A GitHub account for the GitHub Pages route.

## Concept explanation

A **static site** is a set of files that do not change per visitor: `index.html`, CSS, images, and JavaScript. A host only has to deliver those files. This is cheap, fast, and hard to break.

Static is not the same as "no code". A page can run JavaScript in the browser, and a static site can call an external service. But it cannot run your own server-side logic, store a database, or check a login on the server. Use [dynamic application hosting]({{ "/pages/stage-7-deployment-web/dynamic-app-hosting-diy.html" | relative_url }}) for those.

## Route A: GitHub Pages

1. Create a repository, for example `school-site`. Add an `index.html`.
2. In the repository settings, open **Pages** and choose the source branch (for example `main`, folder `/`).
3. Wait for the first build. The site appears at `https://your-user.github.io/school-site/`.
4. For a custom domain, add a file named `CNAME` containing one line, `school.example.org`, and create the matching CNAME DNS record from the previous lesson.
5. Turn on **Enforce HTTPS** after the certificate is issued.

Notes:

- A **public** repository can publish free. Pages for **private** repositories depends on your GitHub plan; check the current plan rules before you rely on it.
- Your published files are public once the site is live, even if the source repository is private. Do not publish anything you would not show on a public web page.

## Route B: a cloud storage bucket

A bucket (for example Amazon S3, Google Cloud Storage, or Cloudflare R2) stores files. Two steps make it a website:

1. Turn on **static website hosting** for the bucket and set `index.html` as the index document.
2. Make the objects readable publicly, or serve the bucket through a CDN that does this for you.

Because a bucket usually has no free HTTPS on your own domain by default, the common pattern is: bucket, then a CDN or edge service in front of it, which provides HTTPS and the custom domain.

Costs can rise with traffic, and a misconfigured bucket can expose files you did not intend to publish. Set a billing alert before you start.

## Small hands-on example

Build a one-page site and check it locally before publishing:

```bash
mkdir -p school-site && cd school-site
printf '<!doctype html>\n<title>Community school</title>\n<h1>Welcome</h1>\n' > index.html
python3 -m http.server 8000
```

```text
Serving HTTP on :: port 8000 (http://[::]:8000/) ...
```

Open `http://localhost:8000/` in a browser. Stop the server with Ctrl+C.

## Comparing the routes

| Question | GitHub Pages | Cloud bucket with CDN |
|---|---|---|
| Setup effort | Low | Medium |
| Free HTTPS on a custom domain | Yes | Usually through the CDN |
| Can be made private | Depends on plan | Depends on configuration |
| Cost at high traffic | Limited | Pay per use |
| Good for | Course and community sites | Large files, media, many regions |

## Common mistakes

- Forgetting the `CNAME` file, so the custom domain resets after each deploy.
- Using absolute paths (`/style.css`) on a project site under `/school-site/`.
- Committing a `.env` or key file into the site folder, which then becomes public.

## Checkpoint

Publish a one-page site with a heading and a contact email (no personal phone numbers). Then share the live URL with one person who is not on your team and ask them to report one broken link.

## Responsible-use note

Publishing a site is publishing to everyone. Check photos for consent, remove private contact details, and state who maintains the site.

## References

- [GitHub Pages documentation](https://docs.github.com/en/pages)
- [Amazon S3: Hosting a static website](https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html)
- [Cloudflare R2 documentation](https://developers.cloudflare.com/r2/)
