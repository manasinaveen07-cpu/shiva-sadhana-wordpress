# Shiva Sadhana — Full-Stack Web Application

Full-stack **React (Vite)** + **Node.js (Express + SQLite)** application for **Shiva Sadhana** — spiritual wellness storefront (`SHIVA10` coupon), sacred travel packages (Varanasi & international), Shraddha Kriya booking form with live INR calculator, Guest House accommodation, Meditation Retreat Center, Articles, Sadhana Squad, and Admin Operations Dashboard.

## Folder Structure

```text
shiva-sadhana-wordpress/
├── frontend/                  # React + Vite frontend UI
├── backend/                   # Node.js + Express REST API & SQLite persistence
├── database/                  # SQLite schema migrations, seeds & DB docs
├── docs/                      # API & project structure documentation
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

See [docs/PROJECT_STRUCTURE.md](docs/PROJECT_STRUCTURE.md) and [docs/API_DOCUMENTATION.md](docs/API_DOCUMENTATION.md).

---

## Quick Start (Node.js Only — No PHP/XAMPP Required)

### 1. Install Dependencies
```bash
npm --prefix backend install
npm --prefix frontend install
```

### 2. Configure Environment (Optional — defaults work out of the box)
- Copy `backend/.env.example` → `backend/.env`
- Copy `frontend/.env.example` → `frontend/.env`

### 3. Run Backend & Frontend Independently
- **Terminal 1 (Backend API on `http://localhost:5000/api`):**
  ```bash
  npm --prefix backend run dev
  ```
- **Terminal 2 (Frontend UI on `http://localhost:5173`):**
  ```bash
  npm --prefix frontend run dev
  ```

### 4. Run Backend API Tests
```bash
npm --prefix backend test
```
