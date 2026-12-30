---
title: "Docker Images"
slug: docker-images
track: docker
description: "Understand Docker images - layers, tags and digests, pulling and listing images, choosing small base images, and removing unused images."
keywords: [docker images, docker image layers, docker tags, docker pull, docker base image, docker image size]
updated: 2026-12-27
faq:
  - q: "What is a Docker image tag?"
    a: "A label for a version of an image, such as python:3.12-slim. If you don't give a tag, Docker uses latest, which can change at any time."
  - q: "Why are Docker images built in layers?"
    a: "Each instruction in a Dockerfile creates a layer. Layers are cached and shared between images, so builds are faster and downloads are smaller."
  - q: "How do I make a Docker image smaller?"
    a: "Start from a slim or Alpine base image, install only what you need, remove build tools in the same step, and use multi-stage builds."
---

An **image** is a read-only template for creating containers. It contains a minimal file system, your app, its dependencies and default settings.

## Layers

Images are built from stacked **layers**. Each Dockerfile instruction adds one. Layers are **cached and shared**: ten images based on `python:3.12-slim` store that base only once.

```bash
docker history python:3.12-slim
```

## Names, tags and digests

```text
registry/namespace/repository:tag
docker.io/library/python:3.12-slim
ghcr.io/thecodelens/demo-app:1.4.0
```

- **Tag**: a human label (`3.12-slim`, `1.4.0`). Tags can be moved to new builds.
- **Digest**: an exact, unchangeable ID (`@sha256:…`). Use it when you must get the same image every time.

## Pull and list

```bash
docker pull nginx:1.27-alpine
docker images
```

```text
REPOSITORY   TAG           IMAGE ID       CREATED       SIZE
nginx        1.27-alpine   3b25b682ea82   2 weeks ago   48MB
python       3.12-slim     d5c2b8b0f1e3   3 weeks ago   125MB
```

*(IDs and sizes will differ on your machine.)*

## Choosing a base image

| Base | Size | Notes |
| --- | --- | --- |
| `ubuntu` / `debian` | Large | Familiar tools |
| `python:3.12-slim` | Medium | Good default for Python |
| `alpine` | Tiny | Uses musl libc; some packages behave differently |
| `distroless` / `scratch` | Smallest | No shell; great for production |

Smaller images download faster and have fewer security issues to patch.

## Remove images

```bash
docker rmi nginx:1.27-alpine
docker image prune        # remove dangling (untagged) images
docker image prune -a     # remove all images not used by a container
```

> **Common mistake:** using `:latest` in production. "latest" just means "whatever was pushed last," so a redeploy can silently pull a different version. Pin a version tag or a digest.

## Practice

Pull `python:3.12`, `python:3.12-slim` and `python:3.12-alpine`, compare their sizes with `docker images`, and note which you would choose for a small web API.
