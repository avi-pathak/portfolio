# Avinash Pathak — Portfolio

Personal portfolio site. React + Vite + TypeScript + Tailwind CSS, served via Nginx in Docker.

## Local development

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs to dist/
```

Edit your email in `src/data.ts` (the `EMAIL` / `PROFILE.email` field). All content lives in `src/data.ts`.

## Docker

```bash
# Build the image
docker compose build

# Run locally -> http://localhost:8080
docker compose up -d
```

## Publish to registry

```bash
docker login registry.qunnovera.com
docker compose build
docker push registry.qunnovera.com/avinash-portfolio:latest
```
