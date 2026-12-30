---
title: "Linux File Permissions"
slug: linux-file-permissions
track: linux
description: "Understand Linux file permissions - read, write and execute for owner, group and others, reading ls -l output, chmod with letters and numbers, chown and sudo."
keywords: [linux file permissions, chmod, chmod 755, chown, linux rwx, ls -l explained]
updated: 2026-12-27
faq:
  - q: "What does chmod 755 mean?"
    a: "The owner can read, write and execute (7), while the group and others can read and execute (5). It is common for scripts and folders."
  - q: "What does chmod 400 do for SSH keys?"
    a: "It makes the private key readable only by its owner. SSH refuses to use a private key that other users can read."
  - q: "What is the difference between chmod and chown?"
    a: "chmod changes what can be done with a file (permissions). chown changes who owns it (user and group)."
---

Linux is a multi-user system, so every file has an **owner**, a **group** and **permissions**.

## Reading ls -l

```text
$ ls -l deploy.sh
-rwxr-xr-- 1 musa devs 512 Dec 27 10:00 deploy.sh
```

| Part | Meaning |
| --- | --- |
| `-` | Type: `-` file, `d` directory, `l` link |
| `rwx` | **Owner** can read, write, execute |
| `r-x` | **Group** can read and execute |
| `r--` | **Others** can only read |
| `musa` | Owner |
| `devs` | Group |

## r, w, x

| Permission | On a file | On a directory |
| --- | --- | --- |
| `r` read | View contents | List files |
| `w` write | Change contents | Create/delete files inside |
| `x` execute | Run as a program | Enter the folder (`cd`) |

## chmod with letters

```bash
chmod u+x deploy.sh      # owner can execute
chmod g-w notes.txt      # group can't write
chmod o-r secret.txt     # others can't read
chmod a+r public.txt     # everyone can read
```

## chmod with numbers

Each digit is a sum: **read = 4, write = 2, execute = 1**.

| Number | Permissions |
| --- | --- |
| 7 | rwx |
| 6 | rw- |
| 5 | r-x |
| 4 | r-- |
| 0 | --- |

```bash
chmod 755 deploy.sh      # rwxr-xr-x  scripts, folders
chmod 644 index.html     # rw-r--r--  normal files
chmod 600 .env           # rw-------  private files
chmod 400 my-key.pem     # r--------  SSH private keys
```

## Owners and sudo

```bash
sudo chown www-data:www-data /var/www/site -R   # change owner and group
sudo ls /root                                    # run one command as root
```

> **Common mistake:** "fixing" a permission error with `chmod 777`. That lets every user on the system change or replace the file. Give only the permissions that are needed.

## Practice

Create a script `hello.sh` containing `echo hello`, try to run it with `./hello.sh`, read the error, fix it with `chmod`, and run it again.
