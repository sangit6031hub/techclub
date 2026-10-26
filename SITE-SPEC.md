# TechClub Site Specification

This document is the authoring contract for the TechClub learning site. It combines the conventions implemented by the Jekyll theme, the existing documentation examples, and the repository's history.

## 1. Scope and source of truth

The site is a Jekyll site using:

- Markdown parsed by Kramdown with GitHub-Flavored Markdown input.
- Rouge for syntax highlighting.
- Bootstrap 3 styles and components.
- jQuery plugins already shipped in `js/`.
- YAML navigation in `_data/`.
- Reusable Liquid components in `_includes/`.
- Page rendering through `_layouts/page.html` and `_layouts/default.html`.

The current student-facing content lives in `index.md` and the curriculum pages under `pages/`. The repository does not retain inherited theme demonstrations, sample product pages, posts, tag archives, news pages, or tooltip demos. Do not introduce sample product or theme-documentation structures into the curriculum.

### Historical context

The repository history records three relevant stages:

1. The initial repository was a generic Jekyll documentation theme with sample products, theme instructions, and formatting demonstrations.
2. The repository was sanitized and given a GitHub Pages workflow.
3. TechClub curriculum navigation and student lesson pages were added while preserving the working theme components.

The GitHub Pages workflow builds with `bundle exec jekyll build --baseurl ...`. Keep changes compatible with that build. Do not add a dependency merely to introduce a new visual pattern.

## 2. Page file and front matter contract

Place active student pages in the appropriate folder under `pages/` unless they are reusable includes. Use lowercase kebab-case folder and file names that match the curriculum structure. Keep inherited theme examples under their excluded legacy folders.

Recommended front matter:

```yaml
---
title: "Conditions and loops"
keywords: python, if statements, loops, iteration
summary: Make decisions and repeat actions with Python.
---
```

### Front matter fields

| Field | Required | Use |
|---|---:|---|
| `title` | Yes | Page title shown in the header, navigation, and search. |
| `permalink` | No for active student pages | Omit this field. Jekyll derives the URL from the source path, for example `pages/stage-1-foundations/python/conditions-loops.md` becomes `/pages/stage-1-foundations/python/conditions-loops.html`. |
| `summary` | Recommended | One-sentence description shown below the title and used for discoverability. |
| `keywords` | Recommended | Comma-separated search terms. |
| `tags` | Optional | Existing allowed tags for categorization. |
| `sidebar` | Usually inherited | Use `home_sidebar` for TechClub pages or another existing sidebar when intentionally using a legacy product. |
| `topnav` | Usually inherited | Use `topnav` to load `_data/topnav.yml`. |
| `toc` | Optional | Set `toc: false` only when the automatic mini-TOC is not useful. |
| `datatable` | Optional | Set `datatable: true` only for pages using the DataTables enhancement. |
| `hide_sidebar` | Optional | Set `hide_sidebar: true` for a deliberate full-width page. |
| `last_updated` | Optional | Use for maintained legacy/reference pages. |

The defaults in `_config.yml` provide `layout: page`, comments, search, `sidebar: home_sidebar`, and `topnav: topnav` for pages. Set a field explicitly only when the page needs different behavior. Do not add a `permalink` to active curriculum pages unless a deliberate redirect or compatibility URL is required.

Do not add obsolete sample-product fields to new pages. The sidebar and stage folders define the current TechClub information architecture.

## 3. Page structure

Use one H1 in the Markdown body only when it improves readability; the page layout already renders `page.title` as the main H1. Prefer H2 and H3 headings for the content so the automatic TOC can discover them.

Recommended lesson order:

1. Learning objectives
2. Prerequisites
3. Concept explanation
4. Small runnable example
5. Guided practice
6. Common mistakes
7. Checkpoint
8. Mini-project
9. Responsible-use note
10. References

Use short paragraphs, descriptive headings, and explicit expected output. Explain what a student should observe, not only what code to type.

## 4. Markdown and links

### External links

Use standard Markdown:

```markdown
[Python beginner guide](https://www.python.org/about/gettingstarted/)
```

External links opened by the navigation automatically receive `target="_blank"` and `rel="noopener"` through the theme. In page content, use normal Markdown unless a specific button or image treatment is needed.

### Internal links

Use the source-path-derived page URL. For links that must work when the site is deployed under `baseurl: /techclub`, prefer Jekyll's `relative_url` filter:

```liquid
[Functions and readable code]({{ "/pages/stage-1-foundations/python/functions.html" | relative_url }})
```

For Markdown-only references, a root-relative link such as `/pages/stage-1-foundations/python/functions.html` is acceptable in local previews but may omit the production base path. Use the `relative_url` form for new pages when deployment under a subpath matters. Use the existing `{% include links.html %}` at the end of legacy pages that rely on generated reference links.

### Anchors

Kramdown generates IDs for ordinary headings:

```markdown
## Model evaluation
```

For HTML headings, provide an explicit ID:

```html
<h2 id="model-evaluation">Model evaluation</h2>
```

The automatic TOC scans `h2`, `h3`, and `h4`.

## 5. Code snippets and syntax highlighting

Use fenced code blocks with a language identifier. The language controls Rouge highlighting:

````markdown
```python
name = "Ada"
print(f"Hello, {name}!")
```
````

Common identifiers:

| Content | Fence |
|---|---|
| Python | `python` |
| JavaScript | `javascript` |
| Shell | `bash` or `shell` |
| PowerShell | `powershell` |
| YAML | `yaml` |
| JSON | `json` |
| HTML | `html` |
| CSS | `css` |
| SQL | `sql` |
| Plain output | `text` |

Rules:

- Prefer complete, runnable snippets.
- Keep beginner snippets small and focused.
- Put expected output in a separate `text` block.
- Never include real passwords, tokens, private student data, or production credentials.
- Use comments only when they clarify a non-obvious line.
- Compile or run new Python examples before publishing.
- Use `text` for output rather than labeling output as Python.

Example:

````markdown
```python
score = 8
if score >= 5:
    print("Pass")
```

```text
Pass
```
````

For a literal Liquid example in a page processed by Jekyll, wrap it in a raw block:

````markdown
```liquid
{% raw %}{% include note.html content="A note" %}{% endraw %}
```
````

## 6. Tables

Use Markdown tables for short, readable comparisons:

```markdown
| Tool | Purpose |
|---|---|
| NumPy | Numerical arrays |
| pandas | Tabular data |
```

Keep tables to three or four columns when possible. Use short headings. Do not put complex lists or multiple paragraphs in a Markdown cell; use `<br/><br/>` only when a compact line break is unavoidable.

Use an HTML table when column widths, cell-level Markdown, captions, or complex content are required:

```html
<table>
<colgroup>
<col width="30%" />
<col width="70%" />
</colgroup>
<thead>
<tr>
<th>Concept</th>
<th>Explanation</th>
</tr>
</thead>
<tbody>
<tr>
<td markdown="span">Feature</td>
<td markdown="span">An input used by a model.</td>
</tr>
</tbody>
</table>
```

### Searchable and sortable tables

For a long table, add `datatable: true` to front matter and mark a Markdown table with the existing delimiters:

```html
<div class="datatable-begin"></div>
```

```markdown
| Topic | Level | Status |
|---|---|---|
| Python | Beginner | Available |
| Robotics | Advanced | Planned |
```

```html
<div class="datatable-end"></div>
```

The layout adds the `display` class and initializes DataTables between those markers. Use this only when search, sorting, or pagination materially helps; do not use it for a small table.

## 7. Highlights, alerts, and callouts

Use the reusable includes rather than copying Bootstrap alert HTML.

### Single-paragraph alerts

```liquid
{% include note.html content="A neutral explanation or prerequisite." %}
{% include tip.html content="A helpful shortcut or learning suggestion." %}
{% include warning.html content="A risk, limitation, or unsafe action." %}
{% include important.html content="A requirement students must not skip." %}
```

The four styles map to Bootstrap info, success, danger, and warning alerts. The `content` value is treated as one inline paragraph. Markdown links work inside the content string:

```liquid
{% include tip.html content="Read the [Python guide](https://www.python.org/about/gettingstarted/) before continuing." %}
```

For a line break inside an alert, use `<br/><br/>`. Do not put block-level Markdown, lists, or fenced code inside the `content` parameter.

### Longer callouts

```liquid
{% include callout.html content="Use this space for a longer **key idea** or project constraint." type="info" %}
```

Supported `type` values are `default`, `primary`, `success`, `info`, `warning`, and `danger`. The type controls the colored left border. The callout does not add a label such as “Note” or “Warning”.

For multiple paragraphs, lists, or code, use ordinary Markdown headings and blocks instead of forcing them into an include.

## 8. Buttons, labels, and links styled as controls

The theme uses Bootstrap button classes. Use an anchor for navigation:

```html
<a href="/pages/build-reference/projects.html" class="btn btn-primary" role="button">View projects</a>
```

Available button styles already used by the theme include:

```html
<a href="/pages/start-here/curriculum.html" class="btn btn-default" role="button">Curriculum</a>
<a href="/pages/build-reference/projects.html" class="btn btn-primary" role="button">Projects</a>
<a href="/pages/build-reference/references.html" class="btn btn-success" role="button">References</a>
```

Use buttons sparingly for a clear next action. Do not use a button merely to decorate ordinary inline links. For external links, add `target="_blank" rel="noopener"` when writing raw HTML.

Use labels for small status or method markers:

```html
<span class="label label-success">Available</span>
<span class="label label-warning">Coming soon</span>
```

Supported label styles are `default`, `primary`, `success`, `info`, `warning`, and `danger`.

## 9. Images and diagrams

Store image assets in `images/`. Prefer the image include because it requires alternative text and supports captions:

```liquid
{% include image.html file="robot-sensor.png" alt="A distance sensor connected to a microcontroller" caption="A simple distance-sensor experiment." max-width="600" %}
```

Supported parameters:

| Parameter | Required | Description |
|---|---:|---|
| `file` | Yes | Filename under `images/`, including a subfolder if used. |
| `alt` | Yes | Concise description for accessibility. |
| `url` | No | Destination when the image is clicked. |
| `caption` | No | Visible figure caption. |
| `max-width` | No | Maximum width in pixels, written as a number only. |

For an image embedded inside a sentence, use:

```liquid
{% include inline_image.html file="sensor-icon.png" alt="Sensor icon" %}
```

Do not use an image as the only way to communicate important information. Explain diagrams in nearby text.

## 10. Tabs and multi-option content

Nav tabs are legacy Bootstrap markup and require HTML. IDs must match:

```html
<ul id="languageTabs" class="nav nav-tabs">
  <li class="active"><a href="#python" data-toggle="tab">Python</a></li>
  <li><a href="#javascript" data-toggle="tab">JavaScript</a></li>
</ul>
<div class="tab-content">
  <div role="tabpanel" class="tab-pane active" id="python">
    <h3>Python</h3>
    <p>Python example.</p>
  </div>
  <div role="tabpanel" class="tab-pane" id="javascript">
    <h3>JavaScript</h3>
    <p>JavaScript example.</p>
  </div>
</div>
```

Rules:

- Make exactly one tab active.
- Keep `href="#id"` and `id="id"` synchronized.
- Use unique IDs on each page.
- Include headings only when they should appear in the mini-TOC.
- Prefer separate sections for beginner lessons unless tabs genuinely reduce repetition.

## 11. Navigation and information architecture

Add a page to `_data/sidebars/home_sidebar.yml` when students should discover it through the main curriculum. Every item needs:

```yaml
- title: Functions
  url: /pages/stage-1-foundations/python/functions.html
  output: web
```

Use `output: web` for all TechClub curriculum pages. PDF generation is not part of the current site build. The sidebar supports folders and one nested `subfolders` level; do not introduce deeper nesting.

Add a top-level link to `_data/topnav.yml` only for major destinations. Use dropdown folders for topic groups. External navigation entries use `external_url`, not `url`.

When adding an internal navigation URL, verify that the generated `/pages/...html` URL matches the Markdown source path. Do not use the source `.md` path as a browser link.

## 12. Special page flags

The default layout loads only the JavaScript needed by ordinary pages. Existing special layouts include:

- `datatable: true` for DataTables.
- `toc: false` to suppress the automatic mini-TOC.
- `hide_sidebar: true` for full-width pages.
Do not add a special layout for a student lesson when headings, Markdown, code, and existing includes are sufficient.

## 13. Accessibility and safety requirements

- Every meaningful image has useful `alt` text.
- Links describe their destination; avoid “click here”.
- Tables have clear headers.
- Do not rely on color alone to communicate status.
- Keep tab controls keyboard navigable.
- Use `role="button"` on raw HTML links styled as buttons.
- Never publish secrets or personally identifying student data.
- Explain uncertainty, limitations, and possible harms in AI examples.
- Do not collect face, voice, location, or other sensitive data for a student project without explicit approval and a safe purpose.

## 14. Review checklist before merging

### Content

- [ ] The page has a title, source-path-derived URL, summary, and useful keywords.
- [ ] The lesson follows the learning sequence and states prerequisites.
- [ ] Code has been run or compiled and expected output is shown.
- [ ] The page includes practice, a checkpoint, and a next step.
- [ ] References point to trustworthy primary documentation.

### Presentation

- [ ] Headings use H2/H3 in a logical order.
- [ ] Code fences specify a language.
- [ ] Tables are short or intentionally DataTables-enabled.
- [ ] Alerts use existing includes.
- [ ] Images have alt text and captions where useful.
- [ ] Buttons are reserved for important actions.

### Integration

- [ ] The page is in the appropriate sidebar.
- [ ] New navigation URLs resolve to the corresponding source-path-derived page.
- [ ] `git diff --check` passes.
- [ ] The Jekyll build or GitHub Pages workflow passes.

## 15. Canonical component inventory

| Component | Canonical implementation |
|---|---|
| Page layout | `_layouts/page.html` |
| Global layout and optional DataTables | `_layouts/default.html` |
| Navigation | `_includes/topnav.html`, `_includes/sidebar.html` |
| Automatic mini-TOC | `_includes/toc.html` |
| Note | `_includes/note.html` |
| Tip | `_includes/tip.html` |
| Warning | `_includes/warning.html` |
| Important | `_includes/important.html` |
| Callout | `_includes/callout.html` |
| Figure image | `_includes/image.html` |
| Inline image | `_includes/inline_image.html` |
| Generated reference links | `_includes/links.html` |
| Alerts and divider values | `_data/alerts.yml` |
| Sidebar navigation | `_data/sidebars/home_sidebar.yml` |
| Top navigation | `_data/topnav.yml` |

## 16. Notebook imports and downloadable exercises

Imported exercises belong under `notebooks/ai-exercises/`, with a corresponding student-facing Markdown lesson under `pages/stage-4-deep-generative-ai/ai-exercises/`. The Markdown lesson must:

- explain the exercise's learning goal and prerequisites;
- link to the downloadable `.ipynb` file;
- identify the local source batch and original filename in the maintainer's import record; student-facing pages should remain self-contained;
- state whether an API key or paid service is required;
- warn students not to commit secrets or private data;
- explain how outputs were handled during import.
- link to the [VS Code Jupyter workflow]({{ "/pages/start-here/jupyter-notebooks.html" | relative_url }}) when students are expected to run the notebook in VS Code.

When importing a notebook:

1. Preserve the original `.ipynb` structure unless an adaptation is necessary.
2. Clear stale outputs before publishing if they contain user-specific, provider-specific, or sensitive content.
3. Add local TechClub ownership metadata in a Markdown cell and notebook metadata; do not make students depend on an external repository to read the lesson.
4. Do not copy credentials, `.env` files, generated datasets containing personal information, or provider infrastructure.
5. Normalize notebook metadata and validate that the JSON opens with `nbformat`.
6. Convert the notebook to Markdown with `jupyter nbconvert --to markdown`.
7. Add TechClub front matter to the converted Markdown page.
8. Compile or run safe code examples and document external setup requirements.

The supported student workflow is either JupyterLab or VS Code with the Microsoft Python and Jupyter extensions. Notebook lessons must not assume that the editor's selected interpreter and the terminal's active environment are the same; setup instructions should show how students verify `sys.executable` and select the matching kernel.

When this document and a sample page disagree, prefer the implementation in the include/layout/data file, update this specification, and then update the page to the current pattern.
