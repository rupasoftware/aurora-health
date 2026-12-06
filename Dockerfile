FROM node:24-bookworm-slim AS frontend
WORKDIR /build
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm PUPPETEER_SKIP_DOWNLOAD=true npm ci
COPY index.html vite.config.js ./
COPY server/ ./server/
COPY src/ ./src/
COPY public/ ./public/
COPY scripts/quality/static-site.js ./scripts/quality/static-site.js
ARG VITE_R2_IMAGES_URL
ARG VITE_SITE_URL
ARG VITE_SITE_INDEXABLE
RUN npm run build

FROM node:24-bookworm-slim AS contact-api
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci --omit=dev
COPY server/ ./server/
COPY src/domains/contact/ ./src/domains/contact/
COPY src/shared/utils/imageUrl.js ./src/shared/utils/imageUrl.js
USER node
CMD ["node", "server/index.js"]

FROM ghcr.io/nginx/nginx-unprivileged:stable-alpine@sha256:00dd7b9d89a7683b2681184cbaa9535aa98d93d3a138ddd9ad323a16f000e35c AS runtime
USER root
RUN apk upgrade --no-cache \
    && apk del --no-network nginx-module-xslt nginx-module-njs
USER 101
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=frontend /build/.ssg/nginx-redirects.conf /etc/nginx/conf.d/redirects.conf
COPY --from=frontend /build/dist/ /usr/share/nginx/html/
EXPOSE 8080
