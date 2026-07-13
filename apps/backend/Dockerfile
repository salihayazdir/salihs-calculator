# Build context: repo root (see docker-compose.yml)
# --- build: compile TypeScript with Nest CLI ---
FROM node:22-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
COPY apps/backend/package.json ./apps/backend/
COPY apps/frontend/package.json ./apps/frontend/
RUN npm ci -w backend

COPY apps/backend ./apps/backend
RUN npm run build -w backend

# --- run: only production deps + compiled JS ---
FROM node:22-alpine AS production

WORKDIR /app

ENV NODE_ENV=production

COPY package.json package-lock.json ./
COPY apps/backend/package.json ./apps/backend/
COPY apps/frontend/package.json ./apps/frontend/
RUN npm ci -w backend --omit=dev && npm cache clean --force

COPY --from=build /app/apps/backend/dist ./apps/backend/dist

EXPOSE 3000

CMD ["node", "apps/backend/dist/main.js"]
