# Luxe Saloon — MERN Stack Booking System

A full-featured saloon appointment booking web application built with MongoDB, Express.js, React, and Node.js.

## Features

### Customer
- Browse all services with category filtering
- View staff profiles and ratings
- Multi-step booking wizard (Service → Staff → Date/Time → Confirm)
- Real-time slot availability check
- View and cancel own bookings
- Register / Login with JWT auth

### Admin
- Dashboard with stats (bookings, revenue, customers)
- Manage all bookings (confirm / complete / cancel)
- CRUD for services
- CRUD for staff with working hours and days
- Seed script with demo data

## Project Structure

```
saloon-booking/
├── backend/
│   ├── models/         # Mongoose schemas (User, Service, Staff, Booking)
│   ├── routes/         # Express routes (auth, services, staff, bookings, admin)
│   ├── middleware/      # JWT auth middleware
│   ├── server.js       # Entry point
│   ├── seed.js         # Demo data seeder
│   └── .env.example    # Environment variables template
└── frontend/
    ├── public/
    └── src/
        ├── components/  # Navbar
        ├── context/     # Auth context (React Context API)
        ├── pages/       # All pages
        │   └── admin/   # Admin pages
        ├── App.js
        └── index.css
```

## Setup Instructions

### Prerequisites
- Node.js >= 16
- MongoDB (local or Atlas)

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm run dev
```

### 2. Seed Demo Data

```bash
cd backend
node seed.js
```

Demo credentials:
- **Admin**: admin@saloon.com / admin123
- **Customer**: john@example.com / customer123

### 3. Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs on `http://localhost:3000`  
Backend runs on `http://localhost:5000`

The frontend proxies API calls to the backend via the `"proxy"` field in `package.json`.

## API Endpoints

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | /api/auth/register | Public | Register |
| POST | /api/auth/login | Public | Login |
| GET | /api/auth/me | User | Get profile |
| GET | /api/services | Public | List services |
| POST | /api/services | Admin | Create service |
| PUT | /api/services/:id | Admin | Update service |
| DELETE | /api/services/:id | Admin | Deactivate service |
| GET | /api/staff | Public | List staff |
| GET | /api/staff/:id/availability | Public | Check slots |
| POST | /api/staff | Admin | Add staff |
| GET | /api/bookings/my | User | My bookings |
| POST | /api/bookings | User | Create booking |
| PUT | /api/bookings/:id/cancel | User | Cancel booking |
| GET | /api/bookings | Admin | All bookings |
| PUT | /api/bookings/:id/status | Admin | Update status |
| GET | /api/admin/stats | Admin | Dashboard stats |

## Tech Stack
- **MongoDB** — Database
- **Express.js** — REST API
- **React** — Frontend (Create React App)
- **Node.js** — Runtime
- **JWT** — Authentication
- **react-router-dom** — Client routing
- **axios** — HTTP client
- **react-toastify** — Notifications
- **bcryptjs** — Password hashing
