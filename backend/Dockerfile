# ─── Stage 1: Dependencies ───────────────────────────────────────────────────
FROM node:18-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

# ─── Stage 2: Production Image ───────────────────────────────────────────────
FROM node:18-alpine AS runner
WORKDIR /app

# Security: run as non-root
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Remove dev files
RUN rm -f .env

USER appuser

EXPOSE 5000
ENV NODE_ENV=production

CMD ["node", "server.js"]