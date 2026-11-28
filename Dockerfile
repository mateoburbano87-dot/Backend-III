# Imagen oficial y liviana
FROM node:20-alpine

# Directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiamos dependencias primero (mejora el cache de Docker)
COPY package*.json ./

# Instalamos TODAS las dependencias (incluidas dev para que los tests corran)
RUN npm ci

# Copiamos el resto del código
COPY . .

# Nos aseguramos de que la carpeta uploads exista y tenga los permisos correctos
# para el usuario node (buena práctica de seguridad)
RUN mkdir -p uploads && chown -R node:node /app

# Cambiamos al usuario no-root por seguridad
USER node

# Exponemos el puerto (debe coincidir con .env)
EXPOSE 3000

# Healthcheck para que Docker sepa si el contenedor está sano
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/health || exit 1

# Comando de arranque
CMD ["npm", "start"]