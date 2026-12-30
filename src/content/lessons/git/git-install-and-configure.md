---
title: "Git Install and Configure"
slug: git-install-and-configure
track: git
description: "Install Git on Windows, macOS and Linux, set your name and email, choose a default branch name and editor, and check your configuration."
keywords: [install git, git config, git user name email, git default branch main, git setup]
updated: 2026-12-27
faq:
  - q: "How do I check if Git is installed?"
    a: "Run git --version in a terminal. If it prints a version number, Git is installed."
  - q: "Why does Git need my name and email?"
    a: "Every commit records an author. Git uses the name and email you configure. On GitHub you can use your private noreply address to keep your email hidden."
  - q: "What is the difference between global and local Git config?"
    a: "--global settings apply to every repository for your user. Settings without --global, run inside a repository, apply only to that repository and override the global ones."
---

## Install Git

**Windows:** download Git for Windows from [git-scm.com](https://git-scm.com/downloads) (includes Git Bash), or:

```bash
winget install --id Git.Git -e
```

**macOS:** run `git --version`; macOS offers to install the developer tools, or use Homebrew:

```bash
brew install git
```

**Linux (Debian/Ubuntu):**

```bash
sudo apt update && sudo apt install git
```

Check it worked:

```bash
git --version
```

## Tell Git who you are

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

To keep your email private on GitHub, use the `…@users.noreply.github.com` address from **GitHub → Settings → Emails**.

## Useful defaults

```bash
git config --global init.defaultBranch main     # new repos start on "main"
git config --global core.editor "code --wait"   # use VS Code for messages
git config --global pull.rebase false           # merge on pull (beginner-friendly)
```

On Windows, keep line endings sane:

```bash
git config --global core.autocrlf true
```

## See your settings

```bash
git config --list --show-origin
```

## Different identity for one project

Inside a repository, leave out `--global`:

```bash
cd my-work-project
git config user.email "me@company.com"
```

> **Common mistake:** committing before setting `user.name` and `user.email`. Git may use a guessed identity from your computer name, and those commits show the wrong author on GitHub.

## Practice

Install Git, set your name, email and default branch, then run `git config --list` and find each setting in the output.
