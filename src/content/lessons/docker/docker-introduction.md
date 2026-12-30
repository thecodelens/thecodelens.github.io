---
title: "Docker Introduction"
slug: docker-introduction
track: docker
description: "What Docker is, the problem containers solve, containers vs virtual machines, images, containers and registries, and your first docker run."
keywords: [docker introduction, what is docker, docker for beginners, containers vs virtual machines, docker run]
updated: 2026-12-27
faq:
  - q: "What problem does Docker solve?"
    a: "\"It works on my machine\" problems. Docker packages an app with everything it needs, so it runs the same on a laptop, a test server and in the cloud."
  - q: "What is the difference between an image and a container?"
    a: "An image is a read-only template, like a recipe or a class. A container is a running instance of an image, like a cooked meal or an object."
  - q: "Is Docker the same as a virtual machine?"
    a: "No. A VM virtualises hardware and runs a full guest operating system. A container shares the host's Linux kernel and isolates only the app, so it is much smaller and starts in seconds."
---

**Docker** packages an application and everything it needs (code, runtime, libraries, settings) into a **container** that runs the same everywhere.

## The problem

"It works on my machine!" Your app needs Python 3.12, three libraries and a config file. The server has Python 3.9 and different libraries. Deployment fails. Docker ships the **whole environment** with the app.

## Containers vs virtual machines

| | Virtual machine | Container |
| --- | --- | --- |
| Includes | Full guest OS + app | App + libraries only |
| Shares | Hardware (via hypervisor) | Host Linux kernel |
| Size | Gigabytes | Megabytes |
| Starts in | Minutes | Seconds or less |

## Key words

- **Image**: a read-only template built in layers (for example `python:3.12-slim`).
- **Container**: a running copy of an image.
- **Dockerfile**: a recipe that builds an image.
- **Registry**: where images are stored and shared, such as Docker Hub, GitHub Container Registry, Amazon ECR, Azure Container Registry and Google Artifact Registry.

## Your first containers

```bash
docker run hello-world
```

```text
Hello from Docker!
This message shows that your installation appears to be working correctly.
```

Run a web server and open http://localhost:8080:

```bash
docker run -d -p 8080:80 --name web nginx
docker ps
docker logs web
docker stop web && docker rm web
```

- `-d` runs in the background, `-p 8080:80` maps your port 8080 to the container's port 80, and `--name` gives it a name.

## Where Docker fits in the cloud

Containers run on **Amazon ECS and EKS**, **Azure Container Apps and AKS**, and **Google Cloud Run and GKE**. Learn Docker once and you can deploy almost anywhere.

> **Common mistake:** thinking data inside a container is safe. When a container is removed, files written inside it are gone. Use **volumes** for databases and uploads.

## Practice

Install Docker Desktop (or Docker Engine on Linux), run `hello-world`, then run nginx on port 8080 and open it in your browser.
