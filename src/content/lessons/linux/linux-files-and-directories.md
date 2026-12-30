---
title: "Linux Files and Directories"
slug: linux-files-and-directories
track: linux
description: "Navigate and manage files on Linux - the directory tree, absolute and relative paths, cd, ls, mkdir, touch, cp, mv, rm and finding files."
keywords: [linux files and directories, linux cd ls, linux mkdir, linux cp mv rm, linux file system]
updated: 2026-12-27
faq:
  - q: "What is the difference between an absolute and a relative path?"
    a: "An absolute path starts from the root, for example /home/musa/notes.txt. A relative path starts from your current folder, for example notes.txt or ../docs."
  - q: "How do I delete a folder in Linux?"
    a: "rmdir deletes an empty folder. rm -r folder deletes a folder and everything in it. There is no recycle bin, so double-check first."
  - q: "What does ~ mean in Linux?"
    a: "Your home directory, such as /home/musa."
---

Everything in Linux is a file inside one big tree that starts at `/` (the **root**).

## Important folders

| Path | Contains |
| --- | --- |
| `/home/you` (`~`) | Your files |
| `/etc` | Configuration files |
| `/var/log` | Log files |
| `/usr/bin` | Programs |
| `/tmp` | Temporary files |
| `/root` | The administrator's home |

## Moving around

```bash
pwd              # where am I?
ls -la           # list everything, with details and hidden files
cd /var/log      # absolute path
cd ..            # up one level
cd ~             # home
cd -             # back to the previous folder
```

## Creating files and folders

```bash
mkdir projects
mkdir -p projects/site/css     # create nested folders
touch projects/site/index.html # create an empty file
```

## Copy, move, rename, delete

```bash
cp index.html backup.html            # copy a file
cp -r site site-backup               # copy a folder
mv backup.html old.html              # rename
mv old.html ~/archive/               # move
rm old.html                          # delete a file
rm -r site-backup                    # delete a folder and its contents
```

## Wildcards

```bash
ls *.log            # all .log files
cp *.jpg photos/    # copy all JPGs
rm report-202?.txt  # ? = one character
```

## Finding files

```bash
find ~ -name "*.py"                 # by name
find /var/log -size +10M            # bigger than 10 MB
du -sh ~/projects                   # folder size
df -h                               # free disk space
```

Example output:

```text
$ df -h /
Filesystem      Size  Used Avail Use% Mounted on
/dev/root        30G   12G   18G  40% /
```

> **Common mistake:** `rm -rf` with a typo or a space, such as `rm -rf / home/old`. That space turns it into "delete `/`". Linux has no recycle bin. Read the command twice before pressing Enter.

## Practice

Create `~/lab/a/b/c`, make three `.txt` files in `c`, copy the `a` folder to `a-copy`, then delete `a-copy`.
