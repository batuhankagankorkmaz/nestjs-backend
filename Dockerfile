FROM node:20-alpine

# Alpine içinde derleme araçlarını yükle (node-gyp hatalarını önler)
RUN apk add --no-cache python3 make g++

WORKDIR /app

# Paketleri kur
COPY package*.json ./
RUN npm install

# Kodları kopyala
COPY . .
ARG DATABASE_URL
ENV DATABASE_URL=$DATABASE_URL

# Prisma'yı derle
RUN npx prisma generate

# Build et
RUN npm run build

EXPOSE 3000
CMD ["node", "dist/src/main"]