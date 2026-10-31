---
title: "AI exercises: book index"
keywords: ai exercises, notebooks, prompt engineering, api, evaluation, agents
summary: A book-style table of contents for the complete AI exercise sequence.
toc: false
---

# AI exercises: book index

This collection is organized as one book. Read the chapters in order; each lesson links to the previous lesson, the next lesson, and this index. The first two chapters build implementation skills. The final chapter applies those skills to engineering experiments.

## How to use this book

1. Read the lesson page before opening its notebook or writing code.
2. Complete the prerequisites and setup shown on that page.
3. Run the smallest sample and confirm the expected behavior.
4. Complete the exercise, save the requested evidence, and then use **Next**.
5. Return to this index whenever you need the full table of contents.

## Prerequisites and common setup

- Python functions, lists, dictionaries, files, exceptions, and virtual environments.
- A text editor and either VS Code with the Python and Jupyter extensions or JupyterLab.
- Basic pandas and plotting knowledge before Chapter 3.
- The [setup and credentials guide]({{ "/pages/start-here/setup-and-credentials.html" | relative_url }}) and [Jupyter notebook workflow]({{ "/pages/start-here/jupyter-notebooks.html" | relative_url }}).

Provider lessons require a key in an environment variable. Never paste, print, commit, or upload a key. Verify the notebook interpreter with `import sys; print(sys.executable)`. Use synthetic or public data and save results as JSON or CSV.

## Source course library

The catalog below includes every notebook found recursively in both requested source trees. Source-course lessons retain their original directory organization under `notebooks/ai-exercises/source-courses/`, and each lesson provides both the GitHub source and related Anthropic documentation when available.

## Table of contents

{% assign current_chapter = "" %}
{% for exercise in site.data.ai_exercises %}
{% if exercise.chapter != current_chapter %}
{% assign current_chapter = exercise.chapter %}

### {{ exercise.chapter }}

{% endif %}
{{ exercise.order }}. [{{ exercise.title }}]({{ exercise.url | relative_url }})
   {{ exercise.summary }}{% if exercise.notebook %} ([notebook]({{ exercise.notebook | relative_url }})){% endif %}{% if exercise.github %} ([GitHub source]({{ exercise.github }})){% endif %}{% if exercise.anthropic %} ([Anthropic docs]({{ exercise.anthropic }})){% endif %}
{% endfor %}

## Completion record

For each page, keep the lesson or notebook, the setup details, code or experiment output, and a short conclusion. Engineering labs additionally require a hypothesis, baseline, metric or rubric, structured results, and reviewed failures.

## References

- [Anthropic Messages API](https://docs.anthropic.com/en/api/messages)
- [GitHub Models documentation](https://docs.github.com/en/github-models)
- [Jupyter documentation](https://docs.jupyter.org/)
- [Python virtual environments](https://docs.python.org/3/library/venv.html)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
