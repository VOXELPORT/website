# Builds the static site and serves it with Caddy (see deploy/docker/Caddyfile). Used by Dokploy.
FROM node:22-alpine AS build
WORKDIR /site
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build && npm run verify

FROM caddy:2-alpine
COPY deploy/docker/Caddyfile /etc/caddy/Caddyfile
COPY --from=build /site/dist /srv
EXPOSE 80
