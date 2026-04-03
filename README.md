# UrbanWatch 🏙️

A role-based civic issue tracking web app built with React. Citizens report problems, engineers resolve them, admins manage everything — all in one place.

---

## What it does

- **Citizens** report civic issues (potholes, waterlogging, broken streetlights) with location, category, and severity. Issues show up on a live map.
- **Engineers** get assigned tickets, update their status, and post progress notes.
- **Admins** manage all issues, assign engineers manually or automatically, handle wards, and monitor workloads.

---
## Tech stack
- React 19 + Vite
- React Router DOM — role-based routing and protected pages
- React-Leaflet — interactive OpenStreetMap issue map
- React Hot Toast — notifications
- localStorage — no backend, all state persists in the browser
---

## Getting started
```bash
git clone https://github.com/your-username/urbanwatch.git
cd urbanwatch
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.
---

## Project structure
```
src/
├── context/        # AuthContext — global auth state
├── components/     # ProtectedRoute, IssueMap
├── pages/          # Login, CitizenDashboard, AdminDashboard, Dashboard
└── mock/           # localData.js — mock database + all CRUD logic
```

---
## Notes

- This is a frontend-only prototype. There is no backend or real database.
- Resetting demo data can be done from the Admin dashboard.
- Map is centered  by default.

---
> Built for BCSE203E – Web Programming | VIT | Winter Semester 2025–26
