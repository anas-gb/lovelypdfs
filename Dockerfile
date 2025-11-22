# Minimal Dockerfile for running backend
FROM node:18-alpine
WORKDIR /app
COPY backend/package.json ./
COPY backend/src ./src
RUN npm install --production
EXPOSE 4000
CMD ["node", "src/index.js"]
