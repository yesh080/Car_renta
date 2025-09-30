# Dockerfile for Next.js application

# 1. Base image with Node.js
FROM node:20-alpine AS base
WORKDIR /app

# 2. Install dependencies
FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci

# 3. Build the application
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Generate Prisma client
RUN npm run db:generate
# Push the schema to the database
RUN npm run db:push
# Build the Next.js app
RUN npm run build

# 4. Production image
FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production

# Copy necessary files from the builder stage
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/server.ts ./server.ts
COPY --from=builder /app/prisma ./prisma

# The database file will be created inside the container.
# For persistent data, you should mount a volume to this path.
COPY --from=builder /app/db ./db

EXPOSE 3000

# Start the application
CMD ["npm", "start"]
