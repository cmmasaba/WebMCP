# ── Build stage ──────────────────────────────────────────────────────────────
FROM node:24 AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci --ignore-scripts

COPY . .
RUN npm run build

# ── Runtime stage ─────────────────────────────────────────────────────────────
FROM node:24 AS runner

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev --ignore-scripts

COPY --from=builder /app/dist ./dist

# Which exported function to serve. Override at deploy time via FUNCTION_TARGET env var.
ENV FUNCTION_TARGET=webMcp

EXPOSE 8080

# The Functions Framework reads PORT from the environment (Cloud Run sets it to 8080).
CMD ["sh", "-c", "npx functions-framework --target=${FUNCTION_TARGET} --source=dist --port=${PORT:-8080}"]
