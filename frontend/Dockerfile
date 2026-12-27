FROM node:24-bookworm-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

FROM deps AS source
ENV NEXT_TELEMETRY_DISABLED=1
COPY . .

# The same code is built once per domain, so each site's pages, sitemap and search data use its own address.
FROM source AS build-com
RUN NEXT_PUBLIC_SITE_URL=https://nickkellyfitness.com npm run build

FROM source AS build-uk
RUN NEXT_PUBLIC_SITE_URL=https://nickkellyfitness.co.uk npm run build

FROM node:24-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 HOSTNAME=0.0.0.0 PORT=3000
COPY --from=build-com --chown=node:node /app/.next/standalone ./
COPY --from=build-com --chown=node:node /app/.next/static ./.next/static
COPY --from=build-com --chown=node:node /app/public ./public
# Started by the frontend-uk service in deploy/compose.
COPY --from=build-uk --chown=node:node /app/.next/standalone ./uk
COPY --from=build-uk --chown=node:node /app/.next/static ./uk/.next/static
COPY --from=build-uk --chown=node:node /app/public ./uk/public
USER node
EXPOSE 3000
HEALTHCHECK --interval=15s --timeout=5s --start-period=20s --retries=5 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:3000/robots.txt').then(r=>process.exit(r.ok?0:1),()=>process.exit(1))"]
CMD ["node", "server.js"]
