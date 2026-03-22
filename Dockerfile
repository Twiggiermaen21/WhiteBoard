# Stage 1: Build
FROM node:20-alpine AS build

WORKDIR /app

# Akceptujemy klucz jako argument budowania
ARG VITE_LIVEBLOCKS_PUBLIC_KEY
ENV VITE_LIVEBLOCKS_PUBLIC_KEY=$VITE_LIVEBLOCKS_PUBLIC_KEY

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# Stage 2: Serve
FROM nginx:stable-alpine

COPY --from=build /app/dist /usr/share/nginx/html

# Opcjonalnie kopiujemy własną konfigurację nginx, jeśli potrzebujemy obsługi SPA (routing)
# COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
