# =========================================================
# Stage 1: Build React Frontend
# =========================================================
FROM node:20-alpine AS frontend-builder
WORKDIR /app/frontend

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# =========================================================
# Stage 2: Run Express API Server & Serve Frontend Build
# =========================================================
FROM node:20-alpine AS server
WORKDIR /app/backend

# Copy backend dependencies configuration
COPY backend/package*.json ./
RUN npm ci --only=production

# Copy backend source files
COPY backend/ ./

# Copy built frontend assets from stage 1 into parent directory's dist
COPY --from=frontend-builder /app/dist /app/dist

# Expose backend port
EXPOSE 5000

ENV NODE_ENV=production
ENV PORT=5000

CMD ["node", "server.js"]
