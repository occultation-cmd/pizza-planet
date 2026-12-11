# Pizza Planet

A pizza ordering front end (React + Vite) for a provided Flask API.
The assignment is in [docs/Start.md](docs/Start.md).

> [!NOTE]
> A log of some of my thoughts on this project can be found in the frontend's [README](/frontend/README.md)

## Run with Docker

```bash
docker compose up --build
```

- App: http://localhost:8080
- API docs: http://localhost:8080/api/ui/
- API login: username `test`, password `test`

If a port is taken (macOS often uses 5000), override it:

```bash
BACKEND_PORT=5001 FRONTEND_PORT=8081 docker compose up --build
```

Orders are kept in a Docker volume that starts with 3 sample orders.
To reset them:

```bash
docker compose down -v
```

## Develop the front end

Run only the API in Docker, then start Vite with hot reload:

```bash
docker compose up -d --build backend
```

```bash
cd frontend && npm install && npm run dev
```

Both Vite and nginx forward `/api` to the backend, so front end code uses
relative URLs such as `/api/orders`. If you changed `BACKEND_PORT`, set it for
`npm run dev` too.

## Test

Unit tests use [Vitest](https://vitest.dev/) and sit next to the code they test,
in `*.test.ts` files. They cover the logic only, not the React components.  I prefer pure functions that hold the business logic over complicated RTL tests that require rendering the DOM.

```bash
cd frontend && npm test
```

Use `npm run test:watch` to rerun them as you edit.

## Layout

- `frontend/`: the React app
- `backend/`: a copy of [order-pizza-api](https://github.com/ryan-jeffords-heb/order-pizza-api)
  (commit `5881e94`, MIT license). Only `Dockerfile` and `.dockerignore` were added.

## API limitations

- There is no endpoint to register users.
- Orders do not record which user placed them.
- Creating an order identical to an existing one (same table, flavor, crust and
  size) returns `409`.
- Listing and deleting orders need no access token; creating one does.
