<p align="center">
  <img src="Frontend/public/studysync-logo.png" alt="StudySync logo" width="96">
</p>

<h1 align="center">StudySync</h1>

<p align="center">
  <strong>Your studies, schedule, and student life — together in one workspace.</strong>
</p>

<p align="center">
  📚 Plan your semester &nbsp;·&nbsp; 🎯 Focus on learning &nbsp;·&nbsp; 📊 Track your progress
</p>

<p align="center">
  <a href="#-about-studysync">About</a> ·
  <a href="#-features">Features</a> ·
  <a href="#-technology-stack">Technology</a> ·
  <a href="#-get-started">Get started</a> ·
  <a href="#-api-overview">API</a>
</p>

StudySync is a student productivity platform that brings academic planning, progress tracking, study tools, and student finances into one workspace. It is built for university and college students, with features tailored to CUET (Chittagong University of Engineering and Technology).

---

## 🌱 About StudySync

Students often manage class schedules, attendance, assessments, grades, study sessions, and expenses in different places. StudySync brings these everyday workflows together so students can plan their week, keep track of coursework, understand academic progress, and manage related responsibilities from a single dashboard.

## ✨ Features

| Area | What you can do |
|---|---|
| **Routine & calendar** | Create and review a class routine, use the Gemini-backed routine image importer, and connect classes or assessments with Google Calendar. A separate PDF/image OCR workspace is available in mock mode by default and needs an OCR adapter for real extraction. |
| **Courses & assessments** | Manage course information, assessment dates, attachments, and related study links. |
| **Attendance & academic results** | Track attendance and review or import academic results, including the CUET result workflow. |
| **CGPA tools** | Calculate semester GPA/CGPA, review academic progress, and explore target-grade scenarios. |
| **Focus & study tools** | Use a Pomodoro-style focus space, ambient audio, a PDF study workspace, math tools, and a dictionary. |
| **Student finances** | Track accounts, transactions, monthly budgets, and money lent or borrowed. |
| **Tuition management** | Keep student records, class slots, notes, monthly progress, and payment details. |
| **Personal workspace** | Customize your profile, avatar, theme, and application settings. |

Some tools and preferences are managed in the browser, while academic, finance, and tuition records can be synchronized with the API for the signed-in user.

## 🧰 Technology Stack

| Area | Technologies |
|---|---|
| **Frontend** | React 18, Vite 6, React Router, Tailwind CSS, Framer Motion |
| **Calendar & visualization** | FullCalendar, Recharts |
| **API** | Python, Django 6.1, Django REST Framework |
| **Authentication & data** | Supabase Auth, Supabase PostgreSQL, verified Supabase access tokens |
| **Integrations** | Google Calendar, Google Drive, Google Gemini |
| **Static serving** | Gunicorn, WhiteNoise |
| **Optional tracker service** | Node.js, Express, MongoDB/Mongoose, Prisma |

The Django API uses PostgreSQL when `DATABASE_URL` is configured and SQLite for local development otherwise. The standalone tracker service under `Backend/tracker` is a separate service and is not started by the root npm scripts.

## 🏗️ Architecture & Integrations

```text
┌──────────────────────────────┐
│ React SPA (Vite)              │
│ localhost:3000                │
└──────────────┬───────────────┘
               │
        ┌──────┴─────────────┐
        │                    │
        ▼                    ▼
┌───────────────────┐  ┌────────────────────────┐
│ Supabase Auth      │  │ Django REST API         │
│ Sign-in / tokens   │  │ /api/v1/                │
└───────────────────┘  └───────────┬────────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │ PostgreSQL or SQLite  │
                         │ User academic, finance│
                         │ and tuition records   │
                         └──────────────────────┘

Optional integrations: Gemini routine import, Google Calendar/Drive,
and the separately hosted tracker service.
```

- **Authentication:** Supabase Auth manages sign-in. The API validates Supabase access tokens before serving protected endpoints.
- **User data:** Django REST endpoints synchronize academic, finance, and tuition records. A local SQLite database is available when a PostgreSQL `DATABASE_URL` is not set.
- **Routine image import:** The Django routine-image endpoint sends uploaded images to Gemini; keep the Gemini credential on the server. The separate PDF/image OCR workspace uses mock responses by default and requires the authenticated OCR adapter described in [its service contract](Frontend/docs/routine-ocr-service.md) for real extraction.
- **Google services:** Google Calendar and Drive features require their corresponding Google OAuth configuration and user authorization.

## 🚀 Get Started

### Prerequisites

- Node.js and npm
- Python and pip (use a Python version supported by Django 6.1)
- A Supabase project for sign-in
- Optional: Google OAuth credentials and a Gemini API key for those integrations

### 1. Clone the repository

```powershell
git clone https://github.com/HypnoToxinAJ/StudySync.git
cd StudySync
```

### 2. Install frontend dependencies

From the repository root:

```powershell
npm install
```

### 3. Configure the environment

Copy the example file to the repository root, then edit `.env`:

```powershell
Copy-Item Frontend\.env.example .env
```

At minimum, configure the Supabase project URL and anon/public key for the frontend and backend:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-supabase-anon-key
```

The root `.env` is read by Vite and Django. Add backend settings as needed:

```env
SECRET_KEY=replace-with-a-long-random-secret
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
DATABASE_URL=
VITE_API_BASE_URL=http://localhost:8000/api/v1
VITE_ROUTINE_OCR_MOCK=true
VITE_ROUTINE_OCR_MAX_FILE_MB=15
VITE_ROUTINE_OCR_TIMEOUT_MS=120000

# Optional integrations
GEMINI_API_KEY=
GEMINI_ROUTINE_MODEL=gemini-2.5-flash
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
VITE_DESMOS_API_KEY=
```

`DATABASE_URL` can be left empty for local SQLite development. Set it to a PostgreSQL connection URL when using PostgreSQL. Routine image import needs `GEMINI_API_KEY`; Google Calendar/Drive features need Google OAuth credentials.

> **Keep secrets private.** Do not commit `.env`, database URLs, `SECRET_KEY`, Google client secrets, or `GEMINI_API_KEY`. Only use public browser-safe values such as the Supabase anon key in `VITE_` variables; never expose a Supabase service-role key or JWT secret to frontend code.

### 4. Set up and run the backend

In a PowerShell terminal:

```powershell
cd Backend
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py runserver 8000
```

The API health check is available at `http://localhost:8000/`.

### 5. Run the frontend

In a second terminal, from the repository root:

```powershell
npm run dev
```

Open `http://localhost:3000`. To use a different backend URL, set `VITE_API_BASE_URL` in the root `.env`.

## 🧪 Testing & Build

Run the frontend production build:

```powershell
npm run build
```

Run the Django test suite from the backend directory:

```powershell
cd Backend
python manage.py test
```

Preview the built frontend from the repository root:

```powershell
npm run preview
```

## 📡 API Overview

The Django API is served under `/api/v1/`. Protected endpoints expect a valid Supabase access token.

| Resource | Method | Path | Purpose |
|---|---|---|---|
| **Current user** | `GET` | `/api/v1/auth/me/` | Retrieve the signed-in user profile. |
| **General sync** | `GET`, `PUT` | `/api/v1/sync/` | Read or synchronize versioned user data. |
| **Courses** | `GET`, `POST` | `/api/v1/academics/courses/` | List or create courses. |
| **Routines** | `GET`, `POST` | `/api/v1/academics/routines/` | List or create routine entries. |
| **Gemini routine import** | `POST` | `/api/v1/academics/routines/import-image/` | Extract routine information from an uploaded image. |
| **Routine OCR adapter** | `POST` | `/api/routine-ocr/extract` | External adapter contract for PDF/image extraction; the repository UI defaults to mock mode. |
| **Assessments** | `GET`, `POST` | `/api/v1/academics/assessments/` | List or create assessments. |
| **Academic results** | `GET`, `POST` | `/api/v1/academics/results/` | Review or import academic results. |
| **Calendar status** | `GET` | `/api/v1/academics/calendar/status/` | Check Google Calendar integration status. |
| **Calendar sync** | `POST` | `/api/v1/academics/calendar/sync/` | Synchronize class routines to Google Calendar. |
| **Google connection status** | `GET` | `/api/v1/academics/google/calendar/connect/` | Check Google Calendar and Drive authorization status. |
| **Finance accounts** | `GET`, `POST` | `/api/v1/finance/accounts/` | List or create financial accounts. |
| **Transactions** | `GET`, `POST` | `/api/v1/finance/transactions/` | List or create income and expense transactions. |
| **Budget** | `PATCH` | `/api/v1/finance/budget/` | Update the finance budget. |
| **Tuition students** | `GET`, `POST` | `/api/v1/tuition/students/` | List or create tuition student records. |

Detail, attachment, settlement, and synchronization routes are defined alongside these resources in the backend URL configuration.

## ☁️ Deployment

The repository includes Vercel SPA routing in `vercel.json`; the frontend build output is `dist`. The Django API can be deployed separately using the provided `gunicorn` and `whitenoise` dependencies. Configure the production API URL, allowed hosts, CORS origins, database, and integration credentials in the hosting environment rather than committing them to the repository.

The Vite development-only CUET result proxy uses a local browser executable. The repository also contains a Vercel-style CUET result function in `Frontend/api/cuet-results/`; configure and validate its deployment routing separately.

## 📄 License & Attribution

No repository-level `LICENSE` file is currently included. Review the license and attribution notices for individual dependencies and bundled assets before redistribution.
