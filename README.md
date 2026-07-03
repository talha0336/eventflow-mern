# ⚡ EventFlow — College Event Management System

A full-stack MERN app for managing college events end-to-end — from registration and QR check-in to live attendance dashboards. Built with a GenZ-coded dark UI using Framer Motion animations, glassmorphism, and neon gradients.

## 🚀 Live Demo
- Frontend: [your-vercel-link.vercel.app]
- Backend API: [your-render-link.onrender.com]

## ✨ Features

### For Students
- Browse and search all campus events
- One-click registration with instant QR code generation
- Personal dashboard showing all registrations + QR codes
- Live check-in status

### For Organizers
- Create and manage events (title, venue, date, capacity, category)
- Live dashboard: total registrations, check-in count, live events
- Attendee list with manual check-in system
- Real-time status updates (upcoming → live → completed)

### System
- Role-based auth: Student / Organizer / Admin (JWT)
- Protected routes per role
- QR code generation (qrcode npm) — unique per registration
- Glassmorphism dark UI with Framer Motion animations
- Fully responsive — mobile + desktop

## 🛠️ Tech Stack
| Layer | Tech |
|---|---|
| Frontend | React.js, React Router v6, Framer Motion, CSS Modules |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose ODM |
| Auth | JWT, bcryptjs, Role-Based Access Control |
| QR | qrcode (backend), qrcode.react (frontend) |
| Deployment | Vercel (frontend), Render (backend) |

## 📁 Project Structure
```
eventflow/
├── backend/
│   ├── controllers/      # Auth, Event, Registration logic
│   ├── middleware/        # JWT auth + role authorization
│   ├── models/           # User, Event, Registration schemas
│   ├── routes/           # API routes
│   └── server.js
└── frontend/
    └── src/
        ├── api/           # Axios + API functions
        ├── components/    # Navbar, EventCard
        ├── context/       # AuthContext (JWT + user state)
        └── pages/         # Landing, Explore, EventDetail,
                          # StudentDashboard, OrganizerDashboard,
                          # CreateEvent, CheckIn, Login, Register
```

## ⚡ Local Setup

### Backend
```bash
cd backend
npm install
cp .env.example .env     # Fill MONGO_URI + JWT_SECRET
npm run dev              # Runs on :5000
```

### Frontend
```bash
cd frontend
npm install
npm start               # Runs on :3000 (proxies to :5000)
```

## 🌐 Deployment

### Backend → Render (free)
1. Push to GitHub
2. New Web Service on render.com → connect repo → set root dir as `backend`
3. Build: `npm install`, Start: `node server.js`
4. Add env vars: MONGO_URI, JWT_SECRET, PORT=5000

### Frontend → Vercel (free)
1. New project on vercel.com → connect repo → set root dir as `frontend`
2. Add env var: `REACT_APP_API_URL=https://your-render-url.onrender.com`
3. Update `frontend/src/api/axios.js` baseURL to use `process.env.REACT_APP_API_URL || '/api'`

## 🔗 API Endpoints
| Method | Endpoint | Auth | Role |
|---|---|---|---|
| POST | /api/auth/register | ❌ | — |
| POST | /api/auth/login | ❌ | — |
| GET | /api/auth/me | ✅ | Any |
| GET | /api/events | ❌ | — |
| POST | /api/events | ✅ | Organizer/Admin |
| PUT | /api/events/:id | ✅ | Organizer/Admin |
| DELETE | /api/events/:id | ✅ | Organizer/Admin |
| GET | /api/events/my-events | ✅ | Organizer/Admin |
| GET | /api/events/dashboard-stats | ✅ | Organizer/Admin |
| POST | /api/registrations | ✅ | Student |
| GET | /api/registrations/my | ✅ | Student |
| GET | /api/registrations/event/:id | ✅ | Organizer/Admin |
| POST | /api/registrations/check-in | ✅ | Organizer/Admin |

## 👨‍💻 Author
**[Your Name]** — Head of Events, Shree LR Tiwari College of Engineering  
GitHub: [@yourusername](https://github.com/yourusername)
