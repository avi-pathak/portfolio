# ---- Frontend build stage ----
FROM node:20-alpine AS build
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm install

COPY . .
RUN npm run build

# ---- Server deps stage ----
FROM node:20-alpine AS server-deps
WORKDIR /srv
COPY server/package.json ./
RUN npm install --omit=dev

# ---- Runtime ----
FROM node:20-alpine AS runtime
WORKDIR /srv
ENV NODE_ENV=production
ENV PORT=80

# server code + its node_modules
COPY server/ ./
COPY --from=server-deps /srv/node_modules ./node_modules
# built frontend
COPY --from=build /app/dist ./public

EXPOSE 80
CMD ["node", "index.js"]
