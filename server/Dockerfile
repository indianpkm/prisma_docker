# BUILD
FROM node:22-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

ENV DATABASE_URL="postgresql://dummy:dummy@localhost:5432/dummy"

RUN npx prisma generate
RUN npm run build


# PRODUCTION
FROM node:22-alpine

RUN addgroup -S nodejs && adduser -S nodeuser -G nodejs

WORKDIR /app

COPY --chown=nodeuser:nodejs --from=builder /app/package.json ./
COPY --chown=nodeuser:nodejs --from=builder /app/node_modules ./node_modules
COPY --chown=nodeuser:nodejs --from=builder /app/dist ./dist
COPY --chown=nodeuser:nodejs --from=builder /app/prisma ./prisma
COPY --chown=nodeuser:nodejs --from=builder /app/prisma.config.ts ./

USER nodeuser

EXPOSE 5000

# CMD ["node", "dist/src/index.js"]

CMD ["sh", "-c", "npx prisma migrate deploy && node dist/src/index.js"]