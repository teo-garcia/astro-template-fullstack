FROM node:24-alpine AS builder

RUN corepack enable

WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .

ARG PUBLIC_SITE_URL=http://localhost:3000
RUN pnpm build
RUN node docker/write-security-headers.mjs

FROM nginx:1.31-alpine-slim AS production

RUN apk upgrade --no-cache

COPY docker/nginx.conf /etc/nginx/nginx.conf
COPY --from=builder /tmp/security-headers.conf /etc/nginx/security-headers.conf
COPY --from=builder /app/dist/ /srv/site/

USER nginx
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
    CMD ["wget", "-q", "-O", "/dev/null", "http://127.0.0.1:3000/api/health"]

ENTRYPOINT ["nginx"]
CMD ["-g", "daemon off;"]
