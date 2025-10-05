# Base stage with shared configuration
FROM node:20-alpine AS base
WORKDIR /usr/src/app
COPY package*.json ./

# Development stage for hot-reload workflows
FROM base AS development
ENV NODE_ENV=development
RUN npm ci
COPY . .
CMD ["npm", "run", "start:dev"]

# Build stage compiles the TypeScript sources
FROM base AS build
ENV NODE_ENV=development
RUN npm ci
COPY . .
RUN npm run build

# Production stage contains only runtime essentials
FROM node:20-alpine AS production
ENV NODE_ENV=production
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=build /usr/src/app/dist ./dist
EXPOSE 3000
CMD ["node", "dist/main.js"]
