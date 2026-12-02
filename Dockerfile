FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY dist/backend/ ./backend/
COPY dist/frontend/ ./frontend/

EXPOSE 8080

ENTRYPOINT ["node", "backend/server.js"]