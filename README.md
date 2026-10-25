# TechClub AI, ML & Robotics

This repository contains the TechClub student learning site. It is a Jekyll site with a progressive curriculum, notebook-style lessons, examples, and project guides.

## Start learning

Students should begin with the [getting started guide](pages/getting-started.md), then follow the [curriculum overview](pages/curriculum.md). Use the [project rubric](pages/project-rubric.md) for every project and the [troubleshooting guide](pages/troubleshooting.md) when something fails.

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

The repository includes beginner Python and data lessons, downloadable AI notebooks, project guidance, and curriculum outlines for the advanced AI and robotics stages. Advanced outlines are intentionally expanded in order; each new lesson should follow [SITE-SPEC.md](SITE-SPEC.md).

Optional data/notebook dependencies are listed in [requirements-student.txt](requirements-student.txt). API clients are intentionally not installed by default.
