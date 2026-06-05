# Support CRM — Customer Support Ticketing System

Full-stack support ticket CRM built for the Datastraw Technologies hiring assignment. Agents manage tickets from a dashboard; customers can submit tickets without logging in.

## Features (assignment + extras)

| Requirement | Implementation |
|-------------|----------------|
| Create tickets | `/submit` — customer name, email, subject, description; auto `TKT-001` ID |
| List tickets | `/tickets` — ID, name, title, status, date |
| Search | Live search across ID, name, email, subject |
| Filter by status | Open / In Progress / Closed |
| View & update | `/tickets/:id` — status updates + internal notes |
| **Extra** | JWT auth, dashboard charts, priority badges, pagination |

## Tech stack

- **Frontend:** React (Vite), Tailwind CSS, React Router, Recharts, Axios
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT
- **Deploy:** Frontend → Vercel · Backend → Render · DB → MongoDB Atlas

## Quick start

### 1. Backend

```bash
cd backend
cp .env.example .env   # add your MongoDB URI and JWT_SECRET
npm install
npm run seed             # creates admin@test.com / 123456 + sample tickets
npm start                # http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev              # http://localhost:5173
```

### 3. Run both (from project root)

```bash
npm install
npm run install-all
npm run seed
npm run dev
```

Open **http://localhost:5173** → sign in with `admin@test.com` / `123456`.

Public ticket form: **http://localhost:5173/submit**

## API endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/tickets` | Create ticket (public) |
| GET | `/api/tickets` | List tickets (`?status=&search=&page=`) — auth required |
| GET | `/api/tickets/:id` | Ticket detail — auth required |
| PUT | `/api/tickets/:id` | Update status — auth required |
| POST | `/api/users/login` | Agent login |

## Project structure

```
support-crm/
├── backend/          # Express API + MongoDB
├── frontend/         # React + Vite + Tailwind
└── package.json      # dev scripts (concurrently)
```

## Demo video checklist

1. Submit a ticket on `/submit`
2. Log in and show ticket list, search, filter
3. Open a ticket, change status, add a note
4. Brief code walkthrough (routes, models, main pages)
5. Mention deployment URLs

## Troubleshooting

- **White / blank screen:** Ensure `frontend/src/main.jsx` imports `./index.css` and you use `npm run dev` (not opening `index.html` directly).
- **Login fails:** Run `npm run seed` and confirm MongoDB is reachable in `backend/.env`.
- **API errors:** Backend must run on port `5000` (Vite proxies `/api` to it).

---

Built for the Datastraw Technologies internship assignment.
