# Build context: repo root (see docker-compose.yml)
# --- build: Vite production bundle ---
FROM node:22-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
COPY apps/backend/package.json ./apps/backend/
COPY apps/frontend/package.json ./apps/frontend/
RUN npm ci -w frontend

COPY apps/frontend ./apps/frontend

# Baked into the JS at build time (browser calls this URL)
ARG VITE_API_URL=http://localhost:3000
ENV VITE_API_URL=$VITE_API_URL

RUN npm run build -w frontend

# --- run: static files via nginx ---
FROM nginx:alpine AS production

COPY --from=build /app/apps/frontend/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
