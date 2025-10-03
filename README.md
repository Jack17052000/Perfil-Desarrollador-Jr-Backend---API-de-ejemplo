# Perfil Backend Jr API

API REST de ejemplo que demuestra un stack típico de desarrollo backend junior con Express, Sequelize, PostgreSQL, autenticación con JWT y pruebas automatizadas.

## Capacidades principales
- Enrutamiento HTTP con Express y controladores modulares.
- Persistencia relacional mediante Sequelize (PostgreSQL en ejecución normal, SQLite en pruebas).
- Hash de contraseñas con bcrypt y sesiones sin estado usando JSON Web Tokens.
- Manejo de errores estructurado a través de `AppError` y middleware centralizado.
- Flujo preparado para contenedores con Docker y Docker Compose.

## Requisitos previos
- Node.js 18+
- npm 9+
- PostgreSQL 14+

## Configuración de entorno
1. Copia `.env.example` a `.env` y ajusta los valores necesarios.
2. Variables clave:
   - `PORT`: Puerto expuesto por la API (3000 por defecto).
   - `NODE_ENV`: `development`, `test` o `production`.
   - `JWT_SECRET` / `JWT_EXPIRATION`: secreto de firmado y tiempo de expiración del token.
   - `DATABASE_URL`: cadena de conexión SQL utilizada fuera de Docker.
   - `DOCKER_DATABASE_URL`: cadena de conexión SQL cuando se ejecuta dentro de contenedores.
   - `POSTGRES_*`: credenciales para el servicio de Postgres incluido en Compose.

## Desarrollo local
```bash
npm install
npm run db:sync
npm run dev
```
El servidor queda disponible en `http://localhost:3000` y expone una verificación rápida en `/health`.

## Utilidades de base de datos
- `npm run db:sync`: sincroniza los modelos con la base configurada.
- `npm run seed:users`: carga usuarios de demostración con idempotencia entre ejecuciones.

## Usuarios de prueba
| Nombre            | Email                        | Rol   | Contraseña    |
|-------------------|------------------------------|-------|---------------|
| Ana Backend       | ana.backend@example.com      | user  | AnaPass123    |
| Luis Dev          | luis.dev@example.com         | user  | LuisPass123   |
| Admin Test        | admin.test@example.com       | admin | AdminPass123  |
| Carlos QA         | carlos.qa@example.com        | user  | CarlosQa123   |
| Beatriz Tester    | beatriz.tester@example.com   | user  | BeatrizTest123|
| Sofia Support     | sofia.support@example.com    | admin | SofiaSupp123  |

## Ejecución con Docker
```bash
docker compose up --build
```
Esto levanta dos servicios:
- `api`: aplicación Express con recarga activa (`npm run dev`).
- `db`: PostgreSQL 15 con volumen persistente (`db-data`).

Se definen límites de CPU y memoria para evitar consumir todos los recursos del host. `api` toma por defecto `DOCKER_DATABASE_URL` y el resto de variables declaradas.

### Imagen de producción
Para construir una imagen optimizada sin dependencias de desarrollo:
```bash
docker build --target production -t jr-backend-profile-api .
```

## Pruebas
```bash
npm test
```
Las pruebas se ejecutan sobre SQLite en memoria. El archivo `tests/setup.js` sincroniza el esquema antes de cada caso.

## Estructura del proyecto
```
src/
  app.js              Bootstrap de Express y manejo global de errores
  server.js           Secuencia de arranque y sincronización ORM
  config/
    env.js            Lectura centralizada de variables de entorno
    database.js       Factoría de Sequelize y validaciones
  controllers/        Lógica HTTP por dominio
  middlewares/        Middlewares compartidos, autenticación y validación
  models/             Definiciones y asociaciones Sequelize
  routes/             Módulos de rutas Express
  services/           Abstracciones de negocio
  validators/         Esquemas Zod para los endpoints
scripts/
  seed-users.js       Cargador de datos de demostración
```

## Notas avanzadas
- `src/utils/AppError.js` encapsula errores operativos con metadatos HTTP para respuestas consistentes.
- `src/config/env.js` valida la presencia de variables críticas y expone un objeto inmutable de configuración.
- Las respuestas de error muestran la traza únicamente fuera de producción para facilitar el debug.
- Los límites de recursos declarados en Compose pueden ajustarse según las capacidades de tu máquina.

Próximos pasos sugeridos: añadir validaciones de entrada adicionales (por ejemplo, reglas por campo según negocio), incorporar migraciones con `sequelize-cli` o ampliar el dominio (proyectos, etiquetas, etc.).
