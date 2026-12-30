---
title: "Git Introduction"
slug: git-introduction
track: git
description: "What Git is, why every developer uses version control, the difference between Git and GitHub, and the basic Git workflow of working directory, staging area and repository."
keywords: [git introduction, what is git, git vs github, version control, git for beginners]
updated: 2026-12-27
faq:
  - q: "What is the difference between Git and GitHub?"
    a: "Git is the version control tool that runs on your computer. GitHub is a website that hosts Git repositories online and adds collaboration features such as pull requests and issues."
  - q: "Why should I use Git?"
    a: "It keeps a full history of your project, lets you undo mistakes, work on features in separate branches, and collaborate with other people without overwriting each other's work."
  - q: "Who created Git?"
    a: "Linus Torvalds created Git in 2005 to manage development of the Linux kernel."
---

**Git** is a **version control system**: it records every change to your files so you can see history, undo mistakes and work with others safely. It was created by Linus Torvalds in 2005 for the Linux kernel and is now used by almost every software team.

## Why use Git?

- **History**: see who changed what, when and why.
- **Undo**: go back to any earlier version.
- **Branches**: try new ideas without breaking the working version.
- **Collaboration**: many people can work on the same project.
- **Backups**: pushing to GitHub keeps a copy online.

## Git vs GitHub

| Git | GitHub |
| --- | --- |
| A tool on your computer | A website / service |
| Tracks versions locally | Hosts repositories online |
| Works offline | Adds pull requests, issues, Actions, Pages |

Alternatives to GitHub include GitLab, Bitbucket and Azure Repos. They all use Git.

## The three areas

1. **Working directory**: your files as you edit them.
2. **Staging area**: changes you've selected for the next snapshot (`git add`).
3. **Repository**: the saved history of snapshots, called commits (`git commit`).

```bash
git init                 # start tracking a folder
git status               # what changed?
git add index.html       # stage a file
git commit -m "Add home page"
git log --oneline        # view history
```

Example output:

```text
$ git log --oneline
3f2a9c1 (HEAD -> main) Add home page
```

## What is a commit?

A **commit** is a snapshot of your project at a moment in time, with a message, an author, a date and a unique ID (hash) such as `3f2a9c1`.

> **Common mistake:** committing everything with one message like "update". Write messages that say what changed and why: `Fix login button on mobile`.

## Practice

Install Git, create a folder, run `git init`, add a `README.md`, and make your first commit.
