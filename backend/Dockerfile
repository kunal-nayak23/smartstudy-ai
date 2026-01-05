# Backend Dockerfile for SmartStudy AI
FROM node:18-alpine

# Create app directory
WORKDIR /app

# Install only production deps by default
COPY package*.json ./
RUN npm ci --only=production

# Copy source
COPY . .

# Expose default port
EXPOSE 4000

ENV NODE_ENV=production
CMD ["node", "server.js"]
