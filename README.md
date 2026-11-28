## Scripts disponibles

| Script | Qué hace |
|--------|----------|
| `npm start` | Corre el server |
| `npm run dev` | Corre con `--watch` |
| `npm test` | Ejecuta la suite con Mocha (usa `.env.test`) |
| `npm run lint` | Ejecuta ESLint |
| `npm run lint:fix` | ESLint con autofix |

> **Nota:** `npm test` dispara automáticamente el script `pretest`, que copia
> `.env.test.example` a `.env.test` si el archivo no existe. Así la suite corre
> desde cero sin pasos manuales.

## Testing

### Herramientas

- **Mocha**: organiza y ejecuta los tests (`describe` / `it`).
- **Chai**: assertions legibles (`expect(...).to.equal(...)`).
- **Supertest**: pega contra la app de Express sin abrir puerto.

### Cómo ejecutar

1. Tener MongoDB corriendo.
2. Asegurarse de tener `.env.test` (hay un `.env.test.example`). Por defecto apunta a `mongodb://localhost:27017/shipnow_test`, una base separada de la de desarrollo.
   - **Opción automática:** el script `pretest` lo genera solo si no existe.
   - **Opción manual:** `cp .env.test.example .env.test`.
3. Correr:
   ```bash
   npm test

## Producción / Docker

Esta sección detalla cómo preparar y ejecutar el proyecto en un entorno de producción usando Docker.

### 1. Variables de entorno necesarias

Para que la app funcione correctamente en producción, el contenedor necesita las siguientes variables (las podés pasar usando un archivo `.env`):

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| `PORT` | Puerto en el que escucha la API | `3000` |
| `MONGODB_URI` | URI de conexión a la base de datos | `mongodb://host.docker.internal:27017/shipnow` |
| `NODE_ENV` | Entorno de ejecución | `production` |
| `LOG_LEVEL` | Nivel de logs de Winston | `info` |

> ⚠️ **Importante:** Asegurate de no subir tu archivo `.env` real al repositorio (ya está en `.gitignore`). Podés usar el `.env.example` como plantilla.

### 2. Cómo correr localmente

1. Instalar dependencias:
   ```bash
   npm install