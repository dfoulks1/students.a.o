# Contributing

Hugo site. Pages are in `content/`, templates in `layouts/`, styles and assets
in `static/`, the logo wall in `data/projects.yaml`.

Build: `scripts/build.sh` (writes `docs/`, the folder GitHub Pages serves). Preview: `hugo server`.
As a pre-commit hook: `ln -s ../../scripts/build.sh .git/hooks/pre-commit`.
No CI.

## Generative AI use

This site was drafted with Claude Code (Claude Sonnet 5.5). Policy:
https://www.apache.org/legal/generative-tooling.html

- A human reviews all public-facing text before it ships.
- Contributors disclose AI-assisted changes in the commit trailer
  (`Co-Authored-By: <model>`).
- Third-party material must be licensed compatibly with Apache-2.0.
- ICLA sections 4, 5, 7 and 8 apply.
