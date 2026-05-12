# 🚀 FitFuel AI

> AI-powered fitness & nutrition platform built with React + Vite, Node/Express, MongoDB, and Supabase Auth.

---

## 📁 Project Structure

```
GYM APP/
├── frontend/          # React + Vite + Tailwind CSS
│   └── src/
│       ├── components/
│       │   ├── layout/    # AppLayout, Sidebar
│       │   ├── ui/        # Buttons, Inputs, Cards
│       │   └── charts/    # Recharts wrappers
│       ├── pages/
│       │   ├── auth/      # LoginPage, SignupPage
│       │   ├── dashboard/ # DashboardPage
│       │   ├── nutrition/ # NutritionPage
│       │   ├── workout/   # WorkoutPage
│       │   └── profile/   # ProfilePage
│       ├── routes/        # ProtectedRoute, PublicRoute
│       ├── context/       # AuthContext (Supabase + MongoDB sync)
│       ├── services/      # supabaseClient.js, api.js (Axios)
│       ├── hooks/         # useApi.js
│       └── utils/         # helpers.js (BMR, TDEE, formatters)
│
└── backend/           # Node.js + Express + MongoDB
    ├── server.js      # Entry point
    └── src/
        ├── config/    # db.js (Mongoose), supabase.js
        ├── controllers/  userController.js
        ├── models/    User.js, Workout.js, NutritionLog.js
        ├── routes/    userRoutes.js, workoutRoutes.js, nutritionRoutes.js
        ├── middleware/   authMiddleware.js, errorHandler.js
        ├── services/  (AI, nutrition API, etc. — Phase 2)
        ├── validators/   userValidators.js
        └── utils/     helpers.js (asyncHandler, apiResponse, paginate)
```

---

## ⚡ Quick Start

### 1. Clone & set up env files

```bash
# Frontend
cd frontend
cp .env.example .env      # Fill in VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY, VITE_API_BASE_URL

# Backend
cd ../backend
cp .env.example .env      # Fill in MONGODB_URI, SUPABASE_URL, SUPABASE_ANON_KEY, JWT_SECRET
```

### 2. Install dependencies

```bash
# Frontend
cd frontend && npm install

# Backend
cd backend && npm install
```

### 3. Run in development

```bash
# Terminal 1 — Backend
cd backend && npm run dev       # http://localhost:5000

# Terminal 2 — Frontend
cd frontend && npm run dev      # http://localhost:5173
```

---

## 🔑 Environment Variables

| Variable | Location | Description |
|---|---|---|
| `VITE_SUPABASE_URL` | frontend/.env | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | frontend/.env | Supabase public anon key |
| `VITE_API_BASE_URL` | frontend/.env | Backend API base URL |
| `MONGODB_URI` | backend/.env | MongoDB Atlas connection string |
| `SUPABASE_URL` | backend/.env | Supabase project URL |
| `SUPABASE_ANON_KEY` | backend/.env | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | backend/.env | Supabase service role key (for JWT verify) |
| `JWT_SECRET` | backend/.env | Secret for any extra JWT signing |
| `PORT` | backend/.env | Server port (default 5000) |
| `FRONTEND_URL` | backend/.env | Allowed CORS origin |

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS 3 |
| Animations | Framer Motion |
| Charts | Recharts |
| Routing | React Router v6 |
| HTTP Client | Axios |
| Auth | Supabase Auth |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Security | Helmet, express-rate-limit, CORS |
| Validation | express-validator |

---

## 📋 API Endpoints (Phase 1)

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/health` | ❌ | Server health check |
| POST | `/api/users/sync` | ✅ | Sync Supabase user → MongoDB |
| GET | `/api/users/me` | ✅ | Get current user profile |
| PUT | `/api/users/profile` | ✅ | Update fitness profile |
| GET | `/api/workouts` | ✅ | List workouts (placeholder) |
| GET | `/api/nutrition` | ✅ | List nutrition logs (placeholder) |
