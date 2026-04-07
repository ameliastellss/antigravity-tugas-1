# Tahap 1: Build file statis Vite
FROM node:20-alpine AS builder

WORKDIR /app

# Menyalin file package.json (jika ada, menggunakan wildcard)
COPY package*.json ./

# Menginstall depedensi Node.js
RUN npm install

# Menyalin seluruh kode frontend
COPY . .

# Melakukan compile / build production
RUN npm run build

# Tahap 2: Menghidangkan file dengan NGINX (Production View)
FROM nginx:alpine

# Menyalin hasil build web statis dari tahap build ke direktori public html nginx
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
