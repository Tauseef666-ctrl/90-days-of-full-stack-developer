# Docker Cheatsheet

Images, containers, multi-stage builds, and Compose v2 — enough to package and run this course's stack.

## Mental model

| Term | What it is |
|---|---|
| Image | immutable, layered filesystem + metadata (a template) |
| Container | a running instance of an image with its own process and writable layer |
| Dockerfile | recipe that builds an image |
| Volume | Docker-managed persistent storage |
| Bind mount | a host directory mounted into the container |
| Network | private DNS + connectivity between containers |

Containers are isolated processes, not tiny VMs. Data disappears when a container is removed unless it lives in a volume.

## Multi-stage Dockerfile

```dockerfile
# syntax=docker/dockerfile:1
FROM node:26-alpine AS deps
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN corepack enable && pnpm install --frozen-lockfile

FROM node:26-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN pnpm build && pnpm prune --prod

FROM node:26-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup -S app && adduser -S app -G app
COPY --from=build /app/package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
USER app
EXPOSE 3000
CMD ["node", "dist/server.js"]
```

```text
# .dockerignore
node_modules
.git
.next
dist
.env*
```

Copy the lockfile before the source so dependency layers cache across code changes. Without `.dockerignore`, the build context balloons and can bake secrets into the image.

## Instructions

| Instruction | Purpose |
|---|---|
| `FROM` | base image; pin a tag |
| `WORKDIR` | working directory (created if missing) |
| `COPY` | copy from the build context — prefer it over `ADD` |
| `RUN` | execute during build; each RUN is a layer |
| `CMD` | default command; replaced by `docker run <image> <cmd>` |
| `ENTRYPOINT` | fixed executable; CMD arguments are appended |
| `ENV` / `ARG` | runtime variable / build-time variable |
| `USER` | drop root privileges |
| `HEALTHCHECK` | command Docker uses to mark the container healthy |

## Commands

```bash
docker build -t taskflow-api .
docker run --rm -p 3000:3000 --env-file .env taskflow-api
docker run --rm -it taskflow-api sh
docker ps -a
docker logs -f <container>
docker exec -it <container> sh
docker stop <container>
docker volume ls
docker system df
docker system prune -af          # unused images/containers/networks
```

| Flag | Meaning |
|---|---|
| `-p 3000:3000` | host port : container port |
| `-v pgdata:/var/lib/postgresql/data` | named volume |
| `-v "$PWD":/app` | bind mount |
| `--env-file .env` | load variables from a file |
| `--restart unless-stopped` | restart policy |

## Compose v2

```yaml
# compose.yaml
services:
  db:
    image: postgres:18-alpine
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: secret
      POSTGRES_DB: app
    ports: ["5432:5432"]
    volumes: [pgdata:/var/lib/postgresql/data]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app -d app"]
      interval: 5s
      retries: 10

  api:
    build: .
    environment:
      DATABASE_URL: postgresql://app:secret@db:5432/app
    ports: ["3000:3000"]
    depends_on:
      db:
        condition: service_healthy

volumes:
  pgdata:
```

```bash
docker compose up -d --build
docker compose logs -f api
docker compose exec db psql -U app -d app
docker compose down          # containers removed, volumes survive
docker compose down -v       # also deletes volumes — wipes the database
```

- `docker compose` (space), not the legacy `docker-compose`. The `version:` key is obsolete.
- Inside a container, `localhost` is the container. Use the service name (`db`).
- `depends_on` only waits for startup unless you add `condition: service_healthy`.

## Networking and ports

| Situation | Address |
|---|---|
| API in Compose calling Postgres | `db:5432` |
| Host machine calling the API | `localhost:3000` |
| Container calling the host (Docker Desktop) | `host.docker.internal` |

Bind the server to `0.0.0.0` inside the container; `127.0.0.1` is only reachable inside that container. `EXPOSE` documents; `-p` publishes.

## Dev vs production

```yaml
# compose.override.yaml — merged automatically for local dev
services:
  api:
    build: { target: build }
    command: pnpm dev
    volumes:
      - .:/app
      - /app/node_modules    # keep image modules, do not shadow with host
    environment: { NODE_ENV: development }
```

| Concern | Dev | Production |
|---|---|---|
| Source | bind mount, hot reload | baked into the image |
| Dependencies | full install | production only |
| Command | `pnpm dev` | `node dist/server.js` |
| User | often root locally | non-root |
| Secrets | `.env` file | platform secret store |

## Secrets and image size

- Never bake secrets into `ENV` or `ARG` — both appear in image metadata and history.
- Inject at runtime (`--env-file`, Compose `environment`, platform secrets).
- Build-time secrets use BuildKit: `RUN --mount=type=secret,id=npmrc ...` + `docker build --secret`.
- Pin tags, use alpine/distroless, install with a frozen lockfile, and copy only runtime artifacts.

## Common mistakes

- **`COPY . .` before installing dependencies.** Every source edit busts the cache and rebuilds take minutes.
- **No `.dockerignore`.** Huge build context, and `.env`/`.git` can end up in the image.
- **Running as root.** Create a user and `USER app` so an RCE is not root in the container.
- **Using `localhost` for another service.** In Compose use the service name.
- **Binding to `127.0.0.1`.** The port is published but unreachable. Bind `0.0.0.0`.
- **Secrets in `ARG`/`ENV`.** They persist in layers. Inject at runtime.
- **`docker compose down -v` on real data.** It deletes named volumes, including Postgres.
- **Relying on `depends_on` alone.** It does not wait for the database to accept connections.

## Interview one-liners

- **Image vs container?** → An image is an immutable template; a container is a running instance with a writable layer.
- **`CMD` vs `ENTRYPOINT`?** → ENTRYPOINT is the fixed executable; CMD supplies defaults and is replaced by `docker run <image> <args>`.
- **`COPY` vs `ADD`?** → COPY copies local files; ADD also fetches URLs and extracts tarballs. Prefer COPY.
- **Why multi-stage builds?** → Build with compilers and dev dependencies, ship only runtime artifacts.
- **Volume vs bind mount?** → Volumes are Docker-managed and portable; bind mounts map a host path and suit live development.
- **How do containers find each other?** → On a user-defined network, by service/container name via Docker's embedded DNS.
- **What is layer caching?** → Unchanged layers are reused, so order instructions from least to most frequently changing.

## Docs

- [docs.docker.com](https://docs.docker.com/) · [Compose file reference](https://docs.docker.com/compose/compose-file/)

**Back to:** [Cheatsheets](README.md) · [Curriculum](../CURRICULUM.md) · [Day 1](../days/day-01.md)
