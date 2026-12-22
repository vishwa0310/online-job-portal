# HireSphere — Full Stack Online Job Portal

A complete, production-ready **Online Job Portal Web Application** built with **React.js (Bootstrap 5)**, **Python FastAPI**, **SQLAlchemy ORM**, **JWT Role-Based Authentication**, and **MySQL**.

---

## 1. Project Folder Structure

```text
online_job_portal/
├── backend/
│   ├── app/
│   │   ├── core/
│   │   │   ├── config.py           # Environment & MySQL connection settings
│   │   │   ├── security.py         # Password hashing (bcrypt) & JWT token creation
│   │   │   └── dependencies.py     # Role-based access control (Admin, Employer, Job Seeker)
│   │   ├── models/
│   │   │   └── models.py           # 7 SQLAlchemy MySQL tables & relationships
│   │   ├── schemas/
│   │   │   └── schemas.py          # Pydantic request/response validation schemas
│   │   ├── routes/
│   │   │   ├── auth.py             # Register, Login, Current User (/me)
│   │   │   ├── users.py            # Job Seeker profile, PDF resume upload, Saved jobs
│   │   │   ├── employers.py        # Company profile & employer job listings
│   │   │   ├── jobs.py             # CRUD & multi-criteria job search/filtering
│   │   │   ├── applications.py     # Apply, track status, shortlist/accept/reject, download PDF
│   │   │   └── admin.py            # Platform stats, user moderation, job approval/rejection
│   │   ├── services/
│   │   │   └── seed_data.py        # Automatic initial demo accounts & jobs seeding
│   │   ├── utils/
│   │   │   └── file_handler.py     # PDF validation & upload storage handler
│   │   ├── database.py             # SQLAlchemy engine & session dependency
│   │   └── main.py                 # FastAPI entrypoint, CORS, static mounts
│   ├── uploads/                    # Uploaded PDF resumes directory
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── assets/styles.css       # Custom theme & responsive styling
│   │   ├── components/             # Navbar, Footer, JobCard, ProtectedRoute
│   │   ├── context/AuthContext.jsx # Global JWT session & role state
│   │   ├── services/api.js         # Axios instance with JWT request interceptor
│   │   ├── pages/                  # All 14 complete React pages
│   │   ├── App.jsx                 # React Router v6 configuration
│   │   └── main.jsx                # Bootstrap 5 & React root mount
│   ├── package.json
│   ├── vite.config.js
│   └── .env.example
└── README.md
```

---

## 2. Database Setup (MySQL)

1. Start your MySQL Server and log into the MySQL shell:
   ```bash
   mysql -u root -p
   ```
2. Create the database:
   ```sql
   CREATE DATABASE online_job_portal CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   EXIT;
   ```
3. All **7 tables** (`users`, `job_seeker_profiles`, `employer_profiles`, `companies`, `jobs`, `job_applications`, `saved_jobs`) and initial demo records are created automatically when the FastAPI backend starts.

---

## 3. Running the Backend (FastAPI)

```bash
cd online_job_portal/backend

# 1. Create and activate virtual environment
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# 2. Install dependencies
pip install -r requirements.txt

# 3. Configure environment variables
cp .env.example .env
# Edit .env and set DB_USER, DB_PASSWORD, and DB_NAME

# 4. Run FastAPI server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```
- Interactive Swagger API Docs: `http://localhost:8000/docs`

---

## 4. Running the Frontend (React + Vite + Bootstrap 5)

Open a second terminal:
```bash
cd online_job_portal/frontend

# 1. Install Node packages
npm install

# 2. Configure API URL
cp .env.example .env

# 3. Start development server
npm run dev
```
- Application URL: `http://localhost:5173`

---

## 5. Pre-Seeded Demo Accounts

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@gmail.com` | `Admin@123` |
| **Employer** | `employer@gmail.com` | `Employer@123` |
| **Job Seeker** | `seeker@gmail.com` | `Seeker@123` |
