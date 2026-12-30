---
title: "Git Commit"
slug: git-commit
track: git
description: "Save snapshots of your work with git add and git commit, write good commit messages, view history with git log and see changes with git diff."
keywords: [git commit, git add, git commit message, git log, git diff]
updated: 2026-12-27
faq:
  - q: "What is the difference between git add and git commit?"
    a: "git add moves changes into the staging area, choosing what goes in the next snapshot. git commit saves the staged changes as a permanent snapshot in the history."
  - q: "How do I change my last commit message?"
    a: "Run git commit --amend -m \"New message\" before pushing. Avoid amending commits that you have already pushed to a shared branch."
  - q: "How often should I commit?"
    a: "Whenever you finish one small, logical change that works, such as fixing one bug or adding one function."
---

A **commit** saves a snapshot of your staged changes with a message.

## The everyday loop

```bash
git status                 # 1. see what changed
git add app.py             # 2. stage one file
git add .                  #    or stage everything in this folder
git commit -m "Add login form validation"   # 3. save the snapshot
```

```text
$ git commit -m "Add login form validation"
[main 8c41d2e] Add login form validation
 1 file changed, 24 insertions(+), 3 deletions(-)
```

## See what changed

```bash
git diff            # unstaged changes
git diff --staged   # staged changes (what will be committed)
```

## View history

```bash
git log --oneline --graph --decorate
```

```text
* 8c41d2e (HEAD -> main) Add login form validation
* 3f2a9c1 Add home page
```

## Writing good messages

| ❌ Weak | ✅ Clear |
| --- | --- |
| `update` | `Fix crash when cart is empty` |
| `stuff` | `Add dark mode toggle to header` |
| `final final v2` | `Upgrade Astro to v7 and fix build warnings` |

Use the **imperative mood** ("Add", "Fix", "Remove"), keep the first line under about 70 characters, and add details on later lines if needed.

## Fixing the last commit

```bash
git add forgotten-file.css
git commit --amend --no-edit      # add to the previous commit
git commit --amend -m "Better message"
```

Only amend commits you **haven't pushed** yet.

## Unstage a file

```bash
git restore --staged secrets.env
```

> **Common mistake:** committing passwords, API keys or `.env` files. Once pushed, assume they are leaked and rotate them. Add such files to `.gitignore` before your first commit.

## Practice

Make three separate commits in a test repo: create a file, edit it, then rename it. View them with `git log --oneline`.
