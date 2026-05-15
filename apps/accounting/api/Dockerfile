# Build context is `apps/accounting/` so we can see the shared `prisma/` dir.

FROM node:20-alpine

# Prisma requires OpenSSL on Alpine.
RUN apk add --no-cache openssl

WORKDIR /app

RUN corepack enable && corepack prepare pnpm@9.7.0 --activate

# Install deps using only the api package.json (cached layer).
COPY api/package.json ./api/
COPY prisma ./prisma
WORKDIR /app/api
RUN pnpm install --no-frozen-lockfile

# Generate Prisma client against the shared schema.
RUN npx prisma generate --schema=../prisma/schema.prisma

# Copy source last so edits don't bust the install layer.
COPY api/tsconfig.json ./
COPY api/nest-cli.json ./
COPY api/src ./src

EXPOSE 4000

# On boot: push the schema (no migrations folder yet) then start in watch mode.
CMD sh -c "npx prisma db push --schema=../prisma/schema.prisma --skip-generate --accept-data-loss && pnpm dev"
