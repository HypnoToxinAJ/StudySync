<p align="center">
  <img src="Frontend/public/favicon.svg" alt="StudySync logo" width="96">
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
  <a href="#-features--use-cases">Features</a> ·
  <a href="#-technology">Technology</a> ·
  <a href="#-get-started">Get started</a> ·
  <a href="#-future-improvements">Roadmap</a>
</p>

## 🌱 About StudySync

StudySync is a full-stack student productivity platform that brings academic planning, progress tracking, study tools, and student finances into one dashboard. It helps students organize everyday responsibilities and see the information they need without juggling separate apps and spreadsheets.

### 💡 The problem

Students often keep class schedules, attendance, assessments, grades, study sessions, and expenses in different places. That makes it easy to miss deadlines, harder to understand academic progress, and difficult to build consistent study habits.

StudySync brings these related tasks into one personal workspace, making it easier to plan the week, stay on top of coursework, and manage student life.

## ✨ Features & use cases

| | What you can do |
|---|---|
| 📅 **Plan your week** | Build and review a class routine, import routine information from an image, and sync events with Google Calendar. |
| ✅ **Keep coursework on track** | Record assessments and deadlines, track attendance, and review courses and academic results. |
| 📈 **Work toward academic goals** | Calculate and analyze CGPA and explore target CGPA predictions. |
| 🎯 **Study with focus** | Use focus tools such as a Pomodoro timer and a PDF study workspace. |
| 💸 **Manage student finances** | Track expenses, budgets, and tuition-related records. |
| 🔎 **Get quick study support** | Use math tools and a dictionary in your study workflow. |
| 👤 **Make it yours** | Manage your profile, avatar, and application settings. |

StudySync is designed for students who want one convenient place to organize their academic routine and related study needs.

## 🧰 Technology

| Area | Technologies |
|---|---|
| **Frontend** | React 18, Vite, React Router, Tailwind CSS, Framer Motion |
| **Data visualization & calendar** | Recharts, FullCalendar |
| **API & backend** | Python, Django, Django REST Framework |
| **Database & authentication** | Supabase PostgreSQL, Supabase Auth, Google OAuth, verified access tokens |
| **Integrations** | Google Auth, Google Gemini for AI-assisted routine image import |
| **Serving** | Gunicorn, WhiteNoise |

## 🚀 Get started

### Prerequisites

- Node.js and npm
- Python and pip
- A Supabase project and the integration credentials listed under [Configuration](#-configuration)

### 1. Install frontend dependencies

From the project root:

```bash
npm install
```

### 2. Configure and start the API

Create a root-level `.env` file and fill in the required values in [Configuration](#-configuration). Then run:

```powershell
cd Backend
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py runserver 8000
```

### 3. Start the frontend

In a second terminal, from the project root:

```bash
npm run dev
```

Open the local URL printed by Vite (by default, `http://localhost:3000`).

### 🔐 Configuration

The root `.env` must contain `SUPABASE_URL`, `SUPABASE_ANON_KEY`,
`DATABASE_URL`, `SECRET_KEY`, `VITE_API_BASE_URL`, `GEMINI_API_KEY`, and the
allowed CORS hosts.

Routine image import uses `gemini-2.5-flash` by default; override it with
`GEMINI_ROUTINE_MODEL` when needed. For legacy HS256 projects,
`SUPABASE_JWT_SECRET` enables local verification. Otherwise, the API verifies
access tokens through Supabase Auth. Add the local and production application
URLs to Supabase Auth's Redirect URLs list.

## 🧪 Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the frontend development server |
| `npm run build` | Build the frontend for production |
| `npm run preview` | Preview the production frontend build |

## 🔭 Future improvements

Ideas for future development:

- 🔔 Add configurable reminders for assessments, classes, and upcoming tasks.
- 📱 Improve offline support and explore a companion mobile experience.
- 📊 Expand insights across attendance, assessment results, and study activity.
- 🔄 Add more import and export options for schedules and student records.
- ✅ Expand automated test coverage and add continuous integration checks.
