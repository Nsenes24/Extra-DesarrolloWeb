# API Node + Sequelize + PostgreSQL

1. Copia `.env.example` a `.env`.
2. Instala dependencias:

```bash
npm install
```

3. Ejecuta:

```bash
npm run dev
```

Rutas principales:
- `POST /auth/login`
- `POST /users`
- `GET|POST|PUT|DELETE /posts`
- `GET|POST|PUT|DELETE /comments`

`/users` excepto `POST` requiere JWT.
