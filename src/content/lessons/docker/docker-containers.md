---
title: "Docker Containers"
slug: docker-containers
track: docker
description: "Run and manage Docker containers - docker run options, listing, stopping, starting, removing, viewing logs, running commands inside with exec, and environment variables."
keywords: [docker containers, docker run options, docker ps, docker exec, docker logs, docker environment variables]
updated: 2026-12-27
faq:
  - q: "How do I get a shell inside a running container?"
    a: "Run docker exec -it CONTAINER sh (or bash if the image includes it)."
  - q: "What is the difference between docker stop and docker rm?"
    a: "docker stop halts a running container but keeps it, so you can start it again. docker rm deletes a stopped container."
  - q: "How do I pass settings to a container?"
    a: "Use environment variables with -e NAME=value, or a file with --env-file .env."
---

A **container** is a running instance of an image. Here are the commands you'll use every day.

## Run a container

```bash
docker run -d --name cache -p 6379:6379 redis:7
```

| Option | Meaning |
| --- | --- |
| `-d` | Detached: run in the background |
| `--name cache` | Give it a name |
| `-p 6379:6379` | Map host port → container port |
| `-e KEY=value` | Set an environment variable |
| `-v data:/data` | Attach a volume |
| `--rm` | Delete the container when it stops |
| `-it` | Interactive terminal |

## List containers

```bash
docker ps        # running
docker ps -a     # all, including stopped
```

```text
CONTAINER ID   IMAGE     COMMAND                  STATUS         PORTS                    NAMES
a1b2c3d4e5f6   redis:7   "docker-entrypoint.s…"   Up 2 minutes   0.0.0.0:6379->6379/tcp   cache
```

## Stop, start, remove

```bash
docker stop cache
docker start cache
docker restart cache
docker rm -f cache        # stop and remove in one step
```

## Logs and inspection

```bash
docker logs cache           # output so far
docker logs -f cache        # follow live (Ctrl+C to stop)
docker stats                # live CPU and memory use
docker inspect cache        # full details as JSON
```

## Run commands inside

```bash
docker exec -it cache redis-cli ping     # → PONG
docker exec -it cache sh                 # open a shell
```

## Environment variables

```bash
docker run -d --name db \
  -e POSTGRES_PASSWORD=change-me \
  -e POSTGRES_DB=shop \
  -p 5432:5432 postgres:16
```

## One-off containers

```bash
docker run --rm -it python:3.12-slim python -c "print('hi from a container')"
```

## Clean up

```bash
docker container prune     # remove all stopped containers
docker system df           # disk used by Docker
```

> **Common mistake:** "port is already allocated." Another container or program is using that host port. Pick a different one: `-p 6380:6379`.

## Practice

Run PostgreSQL in a container, connect to it with `docker exec -it db psql -U postgres`, create a table, then stop and start the container and check that the table is still there.
