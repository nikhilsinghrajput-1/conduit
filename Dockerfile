# Stage 1: Build the React client
FROM node:20-alpine AS builder

WORKDIR /app

# Install root dependencies
COPY package.json package-lock.json* ./
RUN npm install --production=false

# Install client dependencies
COPY client/package.json client/package-lock.json* ./client/
RUN cd client && npm install

# Copy source files
COPY . .

# Build the Vite app
RUN cd client && npm run build

# Stage 2: Production runner
FROM node:20-alpine AS runner

WORKDIR /app

# Copy server files
COPY package.json package-lock.json* ./
RUN npm install --production

COPY server/ ./server/

# Copy built React app
COPY --from=builder /app/client/dist ./client/dist

# Expose Cloud Run port
EXPOSE 8080

ENV NODE_ENV=production
ENV PORT=8080

CMD ["node", "server/index.js"]
