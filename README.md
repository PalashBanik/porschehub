# PorscheHub (fan project, not affiliated with Porsche AG)

Phase 1-3: Spring Boot backend + MySQL + React frontend (Vite, Tailwind).

```
porschehub/
  backend/    Spring Boot 3 (Java 21) REST API
  frontend/   React 18 + Vite + Tailwind 4
```

## 1. Install MySQL (Windows, no Docker)

```powershell
winget search mysql
winget install Oracle.MySQL
```
If the winget package is not found or fails, download **MySQL Installer** from dev.mysql.com and choose "Server only" (MySQL 8.x).
During setup, set a **root password** and remember it. Make sure the MySQL service is running (Services app -> "MySQL80" or similar -> Running).

You do not need to create the database. The app creates `porschehub` automatically and Flyway builds the tables and loads demo data.

## 2. Run the backend (IntelliJ IDEA)

1. IntelliJ -> **Open** -> select the `backend` folder (the one containing `pom.xml`). Wait for Maven to download dependencies (first time takes a few minutes).
2. If asked, set the Project SDK to **Java 21**. Lombok: if IntelliJ asks, enable annotation processing / install the Lombok plugin.
3. Open `PorscheHubApplication.java` -> click the green play icon next to `main`.
4. That first run will probably fail on the DB login. Open **Run -> Edit Configurations -> Environment variables** and add:
   `DB_PASSWORD=your_mysql_root_password`
   Run again.

You should see `Started PorscheHubApplication` and a warning saying the admin account was created.

Check it works: open <http://localhost:8080/api/cars> (JSON list of 20 cars) and <http://localhost:8080/swagger-ui.html> (interactive API docs).

## 3. Default admin login

- Email: `admin@porschehub.dev`
- Password: `ChangeMe123!` (override with `ADMIN_EMAIL` / `ADMIN_PASSWORD` environment variables)

In Swagger: call `POST /api/auth/login`, copy the `token`, click **Authorize** (top right), paste the token. Now `/api/admin/**` endpoints work.

## 4. Environment variables

| Variable | Default | Purpose |
|---|---|---|
| `DB_URL` | local MySQL `porschehub` | JDBC URL |
| `DB_USER` / `DB_PASSWORD` | `root` / `root` | MySQL login |
| `JWT_SECRET` | dev value | **Change in production.** 32+ characters |
| `CACHE_TYPE` | `caffeine` | `caffeine` = in-memory, `redis` = Redis |
| `REDIS_HOST` / `REDIS_PORT` / `REDIS_PASSWORD` | localhost / 6379 | Only used when `CACHE_TYPE=redis` |
| `CORS_ORIGINS` | `http://localhost:5173` | Comma-separated frontend URLs |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | see above | First admin account |
| `AUTH_RATE_LIMIT` | `10` | Login/register attempts per minute per IP |

## 5. API overview

| Method | Path | Access | What it does |
|---|---|---|---|
| POST | `/api/auth/register`, `/api/auth/login` | public | Sign up / log in, returns JWT |
| GET | `/api/auth/me` | user | Current account |
| GET | `/api/cars` | public | Filter: `q, series, fuel, minPrice, maxPrice, minPower, sort` (`price_asc, price_desc, power_desc, speed_asc`) |
| GET | `/api/cars/series` | public | Series names for filter chips |
| GET | `/api/cars/{slug}` | public | Model detail |
| GET | `/api/cars/compare?slugs=a,b,c` | public | 2-3 cars side by side |
| GET | `/api/favorites`, `/api/favorites/ids` | user | My favorites |
| POST / DELETE | `/api/favorites/{carId}` | user | Add / remove favorite |
| GET | `/api/config-options` | public | Colors, wheels, interiors with prices |
| POST | `/api/configurator/estimate` | public | `{carId, colorId, wheelsId, interiorId}` -> price breakdown |
| POST | `/api/test-drives` | public | Request a test drive (linked to account if logged in) |
| GET | `/api/test-drives/mine` | user | My requests |
| GET | `/api/history` | public | Timeline events |
| GET | `/api/admin/stats` | admin | Counts |
| POST / PUT / DELETE | `/api/admin/cars[/{id}]` | admin | Manage cars |
| GET | `/api/admin/test-drives` | admin | All requests |
| PATCH | `/api/admin/test-drives/{id}/status` | admin | `PENDING / CONTACTED / CLOSED` |

## 6. How the pieces map to what you wanted to learn

- **REST APIs**: controllers in `web/`, validation via `jakarta.validation`, one error format in `GlobalExceptionHandler`.
- **Authentication**: `AuthService` (BCrypt hashing), `JwtService` (token creation and checking), `JwtAuthFilter` (reads the token on every request), `SecurityConfig` (who may call what).
- **Database**: entities in `domain/`, repositories in `repo/`, schema and seed data in `resources/db/migration` (Flyway).
- **Caching**: `@Cacheable` / `@CacheEvict` in `CarService`, `HistoryService`, `ConfiguratorService`. Admin edits clear the cache.
- **Rate limiting**: `RateLimitFilter` protects login and register.

## 7. Notes

- Car specs and prices are **approximate demo values**. Check against official Porsche sources before publishing anything.
- Images are placeholders: `image_url` is empty and the frontend will draw designed placeholders. You can paste your own image URLs through the admin API.
- Redis is optional. To use it, install/run Redis (or use Railway's Redis) and set `CACHE_TYPE=redis`.

## 8. Run the frontend (needs the backend running)

Open a **second** terminal (keep the backend one open):

```cmd
cd frontend
npm install
npm run dev
```

Open <http://localhost:5173>.

- In development, Vite forwards `/api` requests to the backend at **http://localhost:8081** (the port you used). If your backend runs on 8080, start the frontend with `set VITE_PROXY_TARGET=http://localhost:8080` first.
- Pages: Home, Models (filters), Model detail, Compare, Configurator, History, Test drive, Login/Register, Favorites, Account, Admin (log in as the admin account first).
- Dark and light themes: use the sun/moon button in the top bar. The choice is remembered.
- Colours live in one place: the `:root` and `.dark` blocks at the top of `frontend/src/index.css`.
- Placeholder car art is drawn in code. To use real photos, add an image URL to a car in the Admin page (Cars, Edit, Image URL).

## 9. Next: deployment (Railway)

Not done yet. It will need: the backend deployed with a MySQL service, `JWT_SECRET`, `ADMIN_PASSWORD` and `CORS_ORIGINS` set, and the frontend built with `VITE_API_URL` pointing at the backend.
