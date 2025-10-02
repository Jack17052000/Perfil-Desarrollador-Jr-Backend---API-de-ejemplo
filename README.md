# Perfil Desarrollador Jr Backend - API de ejemplo

Esta API REST es un ejemplo completo que cubre los puntos descritos en `Perfil_Desarrollador_Jr_Backend.md`:
- Endpoints REST con Express.
- Persistencia de datos con Sequelize y PostgreSQL.
- Autenticación con JWT.
- Pruebas con Jest y Supertest.
- Contenerización con Docker.

## Requisitos
- Node.js 18+
- PostgreSQL 14+
- npm 9+

## Configuración local
1. Copia `.env.example` a `.env` y ajusta las variables.
2. Instala dependencias:
   ```bash
   npm install
   ```
3. Sincroniza modelos:
   ```bash
   npm run db:sync
   ```
4. Ejecuta en modo desarrollo:
   ```bash
   npm run dev
   ```

La API queda disponible en `http://localhost:3000`.

## Uso con Docker
```bash
docker-compose up --build
```

Esto levanta PostgreSQL y la API. El servicio queda expuesto en `http://localhost:3000`.

## Scripts útiles
- `npm start`: ejecuta la API en modo producción.
- `npm run dev`: inicia con recarga automática vía nodemon.
- `npm run db:sync`: sincroniza los modelos con la base de datos.
- `npm run seed:users`: crea tres usuarios de ejemplo (incluye contraseñas de prueba).
- `npm test`: ejecuta las pruebas con Jest y Supertest (usa SQLite en memoria).

## Usuarios de ejemplo
| Nombre        | Email                     | Rol   | Contraseña   |
|---------------|---------------------------|-------|--------------|
| Ana Backend   | ana.backend@example.com   | user  | AnaPass123   |
| Luis Dev      | luis.dev@example.com      | user  | LuisPass123  |
| Admin Test    | admin.test@example.com    | admin | AdminPass123 |

## Endpoints principales
### Autenticación
- `POST /api/auth/register`: crea un usuario nuevo.
- `POST /api/auth/login`: autentica y genera un token JWT.

### Tareas (requieren header `Authorization: Bearer <token>`)
- `POST /api/tasks`: crea una tarea.
- `GET /api/tasks`: lista las tareas del usuario.
- `GET /api/tasks/:id`: detalle de tarea.
- `PUT /api/tasks/:id`: actualiza una tarea.
- `DELETE /api/tasks/:id`: elimina una tarea.

## Pruebas
Las pruebas unitarias y de integración se ubican en `tests/` e incluyen casos de autenticación y manejo de tareas. Antes de cada test la base de datos se reinicia con SQLite en memoria.

## Próximos pasos sugeridos
- Agregar validaciones de entrada con Joi o Zod.
- Preparar migraciones con `sequelize-cli`.
- Expandir el dominio (por ejemplo, proyectos y etiquetas).