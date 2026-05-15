# Dev-mode image — fast iteration over `next dev` with HMR via the bind mounts
# declared in docker-compose.yml.

FROM node:20-alpine

WORKDIR /app

# pnpm via corepack
RUN corepack enable && corepack prepare pnpm@9.7.0 --activate

# Install dependencies first so they cache across source edits.
COPY package.json ./
RUN pnpm install --no-frozen-lockfile

# Copy the rest of the app (source is also bind-mounted in dev for HMR).
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1
EXPOSE 3000

CMD ["pnpm", "dev"]
