---
title: "Project 2: a community school website"
keywords: project, school website, static site, GitHub Pages, custom domain, private repository, content, accessibility, privacy
summary: Plan and publish a static website for a community school, covering content, repository, domain, hosting, privacy, and handover.
---

# Project 2: a community school website

**Status:** Stage 7 project. Build it as a static site, then decide later whether any part needs a dynamic app.

## Goal

A clear, accurate, accessible website that tells families, teachers, and partners what the school is, what it teaches, how to join, and how to get in touch. It must be easy for a non-technical volunteer to update.

## Learning objectives

- plan a website from the people who will read it;
- set up a repository, a domain, and hosting, and explain each choice;
- write content that is accurate, accessible, and privacy-aware; and
- hand the site over so it keeps working after the builder leaves.

## Step 1: Plan the audience and content

Write one sentence per visitor: "A parent wants to know the fee and the timetable." Then list the pages.

| Page | Must include |
|---|---|
| Home | What the school is, who it serves, a clear "how to join" link |
| About | Mission, values, who runs it, history in brief |
| Classes | Subjects, age groups, teachers (with consent), timetable, language of instruction |
| Join | Eligibility, how to apply, fees or "free", next intake date, what to bring |
| Events | Upcoming dates, location, how to register |
| Contact | One email address for general enquiries, a phone number if staffed, opening hours, a map link |
| Policies | Child safety, privacy, photo consent, complaints procedure |
| Donate or volunteer (optional) | What help is needed and how it is used |

Keep every page short. Use plain language. Add a last-updated date on each page.

## Step 2: Set up the repository

- Create a repository, for example `school-site`. Choose **private** while you draft, and **public** only when the site is ready to publish. Check your GitHub plan before relying on Pages from a private repository.
- Add a `README.md` that says what the site is, who maintains it, how to edit a page, and how to deploy.
- Add a `.gitignore` for editor and system files. Never commit passwords, keys, or personal data files.
- Keep content in Markdown or simple HTML, and images in an `images/` folder with descriptive file names.
- Use the [context root rules]({{ "/pages/stage-7-deployment-web/context-roots-and-base-urls.html" | relative_url }}) so links work on both the project path and the custom domain.

## Step 3: Choose and register the domain

- Pick a name that is short and clearly tied to the school. Check the name is not already used by a similar school or charity.
- Register it through a registrar with auto-renew and registrar lock on. Use a shared role account, not one person's inbox.
- Record the registrar, expiry date, and login holders in the handover file.

## Step 4: Connect the domain and host it

1. Add a `CNAME` file in the repository root containing the domain, for example `www.school.example.org`.
2. Create a `CNAME` DNS record pointing `www` to your GitHub Pages address ([see the subdomain lesson]({{ "/pages/stage-7-deployment-web/subdomains-and-dns.html" | relative_url }})).
3. For the bare domain, follow the registrar's or GitHub's current instructions for `A` records, then redirect the bare name to `www` (or the reverse) so there is one main address.
4. Enable HTTPS and enforce it once the certificate is ready.
5. Test the old and new addresses, and add a redirect from any old website.

## Step 5: Build and check

- Build locally with a simple static server, then check every link and image.
- Check the layout on a phone-width screen and check the page without a mouse.
- Check colour contrast and that every image has alternative text.
- Check the page title and description for each page for search and sharing.
- Run a link checker and fix broken links before launch.

## Step 6: Privacy and safety

- Get written consent before publishing any photo of a child or adult. For children, get parental consent and avoid naming them.
- Do not publish children's full names, addresses, or schedules that reveal where they will be.
- Use one public contact address, not personal phone numbers.
- Write a short privacy notice that says what is collected (for example, an enquiry email), who sees it, and how to ask for deletion.
- Do not use third-party tracking scripts unless you have a reason and have told visitors.

## Step 7: Launch and handover

Use this checklist before you announce the site:

- [ ] Domain renews automatically, and lock is on
- [ ] HTTPS is enforced on every address
- [ ] No secrets, personal data, or unpublished drafts are in the repository
- [ ] Photo consent forms are filed
- [ ] Contact address is monitored, with a named person and a backup
- [ ] README explains how to edit and deploy
- [ ] Two people have access to the repository and domain account
- [ ] A calendar reminder exists for the domain renewal and an annual content review

## Common mistakes

- Launching with out-of-date dates for events or fees.
- Only one person can access the domain, so it is lost when they leave.
- Publishing a draft because the repository was public by accident.
- Building a complex site that no volunteer can update.

## Checkpoint

Show a classmate the live URL, the README, and the handover checklist. Ask them to find the fee and the contact address in under one minute. If they cannot, revise the page.

## Responsible-use note

A school website shapes trust. State clearly who runs the school, what it does, and what is not known yet. Do not present a plan as a confirmed service.

## References

- [GitHub Pages documentation](https://docs.github.com/en/pages)
- [W3C Web Accessibility Initiative: Quick reference (WCAG)](https://www.w3.org/WAI/WCAG22/quickref/)
- [Information Commissioner's Office (UK)](https://ico.org.uk/)
