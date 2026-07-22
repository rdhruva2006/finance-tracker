# Finance Portfolio Tracker

A simple full-stack CRUD app to manage investment holdings.

**Stack:** NestJS (TypeScript) + PostgreSQL (backend) · React + Vite (frontend) · JWT auth

## Project Structure
```
finance-tracker/
  backend/    NestJS API
  frontend/   React app
```

## 1. Database Setup

Create a PostgreSQL database:
```sql
CREATE DATABASE finance_tracker;
```
Tables are auto-created on server start via TypeORM `synchronize: true` (fine for dev/assessment use).

## 2. Backend Setup

```bash
cd backend
cp .env.example .env   # update DB credentials if needed
npm install
npm run start:dev
```
Runs on `http://localhost:3000`.

### Backend Environment Variables (.env)
| Variable | Description |
|---|---|
| DB_HOST | Postgres host |
| DB_PORT | Postgres port |
| DB_USERNAME | Postgres username |
| DB_PASSWORD | Postgres password |
| DB_NAME | Database name |
| JWT_SECRET | Secret used to sign JWTs |
| PORT | API port (default 3000) |

## 3. Frontend Setup

```bash
cd frontend
cp .env.example .env   # points to backend URL
npm install
npm run dev
```
Runs on `http://localhost:5173`.

### Frontend Environment Variables (.env)
| Variable | Description |
|---|---|
| VITE_API_URL | Base URL of backend API |

## API Documentation

### Auth
| Method | Endpoint | Body | Description |
|---|---|---|---|
| POST | /auth/register | `{ name, email, password }` | Create a user |
| POST | /auth/login | `{ email, password }` | Returns `{ accessToken, user }` |

All routes below require header: `Authorization: Bearer <accessToken>`

### Investments
| Method | Endpoint | Body | Description |
|---|---|---|---|
| POST | /investments | `{ investmentName, investmentType, investedAmount, currentValue, purchaseDate }` | Create investment |
| GET | /investments | - | List all investments for logged-in user |
| GET | /investments/:id | - | Get one investment |
| PUT | /investments/:id | any of the above fields | Update investment |
| DELETE | /investments/:id | - | Delete investment |

### Portfolio
| Method | Endpoint | Description |
|---|---|---|
| GET | /portfolio/summary | Returns `{ totalInvested, currentValue, profit, profitPercentage }` |

## Database Schema

**users**: id (UUID, PK), name, email (unique), password (hashed)

**investments**: id (UUID, PK), user_id (FK → users.id), investment_name, investment_type, invested_amount, current_value, purchase_date, created_at, updated_at

## Notes
- Passwords are hashed with bcrypt.
- Investments are scoped to the logged-in user (JWT sub claim), so users only see their own data.
