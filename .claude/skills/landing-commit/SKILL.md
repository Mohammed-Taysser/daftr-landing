---
name: landing-commit
description: Commit the current landing-site changes as a short series of focused one-line Conventional Commits, after verification, with the owner approving the grouping first. Use only when the owner has asked for a commit in this conversation; never on your own initiative.
allowed-tools: Bash(git add *) Bash(git commit *)
---

# Commit by category

1. Verify first: run `landing-verify`. If anything is red, stop and report.
2. Read everything: `git status`, `git diff`, untracked files. Anything unexpected (a secret, `.env`, `out/`, `node_modules`, a file you do not recognise): ask, do not include it.
3. Group by reason to change, for example `feat(site)`, `feat(copy)`, `style`, `build(deps)`, `chore(release)`, `docs`, `chore(ai)`.
4. Propose the grouping (files and one-line messages) and **wait for the owner's approval**.
5. Commit each group: `git add <files>` then `git commit -m "type(scope): summary"`. One line, no body, no `Co-Authored-By`, no AI attribution, never `--no-verify`.
6. Show `git log --oneline`. Then ask before pushing `dev` (AGENTS.md §8): with other work still to come, recommend one push at the end. **Never push `main`** without the owner's yes: it is the live site.
