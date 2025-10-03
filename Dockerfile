# Installs dependency tree once and reuses it across stages.
FROM node:18-alpine AS base
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Development stage keeps dev dependencies and full source code for hot reload.
FROM base AS development
ENV NODE_ENV=development
COPY . .
CMD ["npm", "run", "dev"]

# Production stage strips dev dependencies and copies only runtime artifacts.
FROM base AS production
WORKDIR /app
ENV NODE_ENV=production
RUN npm prune --production
COPY src ./src
COPY scripts ./scripts
COPY package*.json ./
COPY README.md ./
COPY .env.example ./
USER node
EXPOSE 3000
CMD ["node", "src/server.js"]
