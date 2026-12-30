---
title: "Linux Introduction"
slug: linux-introduction
track: linux
description: "What Linux is, why it runs most cloud servers, distributions, the shell and terminal, and your first Linux commands."
keywords: [linux introduction, what is linux, linux for beginners, linux commands, linux distributions]
updated: 2026-12-27
faq:
  - q: "Why do cloud servers use Linux?"
    a: "Linux is free, stable, secure, light on resources, easy to automate and supported by every cloud provider. Most cloud virtual machines and almost all containers run Linux."
  - q: "Which Linux distribution should a beginner learn?"
    a: "Ubuntu is the most common choice for beginners and cloud servers. The commands you learn work almost the same on Debian, Fedora, Amazon Linux and others."
  - q: "Can I practise Linux on Windows?"
    a: "Yes. Install WSL (Windows Subsystem for Linux) with wsl --install, or use the free browser shells in AWS CloudShell, Azure Cloud Shell or Google Cloud Shell."
---

**Linux** is a free, open-source operating system first released by Linus Torvalds in 1991. It powers most of the internet: cloud servers, containers, Android phones and all of the world's top supercomputers.

## Why learn Linux for the cloud?

- Most cloud **virtual machines** run Linux.
- **Docker containers** are almost always Linux.
- Cloud tools (`aws`, `az`, `gcloud`, `kubectl`, `terraform`) are used from a terminal.
- Automation means writing commands and scripts.

## Distributions

A **distribution** ("distro") is Linux plus a set of tools and a package manager.

| Distro | Package manager | Common use |
| --- | --- | --- |
| Ubuntu / Debian | `apt` | Cloud servers, desktops, beginners |
| Fedora / RHEL / Rocky | `dnf` | Enterprise servers |
| Amazon Linux | `dnf` | AWS EC2 |
| Alpine | `apk` | Tiny Docker images |

## The terminal and the shell

The **terminal** is the window; the **shell** (usually `bash` or `zsh`) is the program that reads your commands.

```bash
whoami          # your user name
pwd             # current folder (print working directory)
ls              # list files
date            # current date and time
uname -a        # kernel and system info
```

Example output:

```text
$ whoami
musa
$ pwd
/home/musa
```

## Getting help

```bash
man ls          # the manual page (press q to quit)
ls --help       # quick help
```

## Practise without installing anything

- **Windows:** `wsl --install` gives you Ubuntu.
- **Browser:** AWS CloudShell, Azure Cloud Shell and Google Cloud Shell are free Linux terminals.

> **Common mistake:** pasting commands that start with `sudo` without reading them. `sudo` runs a command as the administrator (root) and can change or delete anything.

## Practice

Open a Linux terminal and run `whoami`, `pwd`, `ls -la` and `uname -a`. Write down what each one told you.
