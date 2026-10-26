# TechClub AI, ML & Robotics

This repository contains the TechClub student learning site. It is a Jekyll site with a progressive curriculum, notebook-style lessons, examples, and project guides.

## Start learning

Students should begin with the [getting started guide](pages/start-here/getting-started.md), then follow the [curriculum overview](pages/start-here/curriculum.md). Use the [project rubric](pages/build-reference/project-rubric.md) for every project and the [troubleshooting guide](pages/start-here/troubleshooting.md) when something fails.

## Local development

```bash
bundle install
bundle exec jekyll serve
```

Open <http://localhost:4000/> in a browser.

## Content roadmap

The curriculum is intentionally staged:

1. Foundations and Python
2. Data and mathematics
3. Classical machine learning
4. Deep learning and computer vision
5. Generative AI and language systems
6. Electronics and robotics
7. Deployment, safety, and research

The repository includes beginner Python and data lessons, classical ML lessons, downloadable AI notebooks, project guidance, and expanded transition lessons for deep learning, generative-AI evaluation, and robotics control. Pages are organized under stage folders; advanced outlines are intentionally expanded in order. Each new lesson should follow [SITE-SPEC.md](SITE-SPEC.md). The [learning and project practices](pages/start-here/learning-practices.md) page explains the evidence, reproducibility, safety, and reflection expected throughout the journey.

The repository contains only TechClub curriculum pages, student notebooks, build guidance, and the shared Jekyll assets required to publish them. Theme demonstrations and sample product content have been removed.

Optional data/notebook dependencies are listed in [requirements-student.txt](requirements-student.txt). API clients are intentionally not installed by default.
