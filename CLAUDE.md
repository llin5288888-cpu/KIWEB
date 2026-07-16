# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Current State

This repository (KIWEB) is effectively empty. As of the latest analysis it contains **no source code, build configuration, tests, or application documentation** — the only tracked file is this `CLAUDE.md`. There is nothing to install, build, lint, or test yet, and there is no architecture to describe.

Verified facts about the current repository:

- It is a git repository with a single commit (`Add initial CLAUDE.md for empty repository`).
- `CLAUDE.md` is the only file tracked on any branch.
- No language, framework, package manager, or toolchain has been established.

Do not infer a project purpose, tech stack, or conventions that are not actually present in the tree — there are none yet.

## Guidance for Future Sessions

When real code lands, replace the placeholder sections above and document the following, keeping every claim grounded in what is actually in the repository:

- **Purpose & tech stack** — what the project does and the primary language(s), framework(s), and package manager in use.
- **Common commands** — the exact commands to:
  - install dependencies
  - build the project
  - run the linter / formatter
  - run the full test suite **and how to run a single test** (the most frequently needed variant)
  - start the app locally (dev server, CLI entry point, etc.)
- **Architecture** — high-level structure notes, added only once the codebase is large enough that the layout isn't obvious from a directory listing. Focus on the "big picture" that requires reading multiple files to understand (module boundaries, data flow, key abstractions), not a file-by-file inventory.
- **Conventions** — any non-obvious project-specific patterns, naming rules, or workflows a contributor must follow.

### Principles

- Do not assume a language, framework, or toolchain until one is actually established in the repository.
- Prefer verifying commands against the real config files (`package.json`, `Makefile`, `pyproject.toml`, CI workflows, etc.) rather than guessing.
- Keep this file concise and accurate; remove guidance that no longer applies as the project evolves.
