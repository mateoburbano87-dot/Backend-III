# Etapa 1: Build (instala todas las dependencias)
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Etapa 2: Producción
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

# Copiamos dependencias desde el builder
COPY package*.json ./
COPY --from=builder /app/node_modules ./node_modules

# Copiamos el código fuente
COPY . .

# Creamos la carpeta de uploads y asignamos permisos al usuario node
RUN mkdir -p uploads logs && chown -R node:node /app
USER node

EXPOSE 3000

# Healthcheck para el contenedor
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/health || exit 1

CMD ["npm", "start"]