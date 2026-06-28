# AI Resume Analyzer — Manual Setup Guide

> This file documents every step needed to build, configure, and run this project from scratch.
> It is updated alongside the codebase as the project evolves.
>
> Last updated: 2026-06-26

---

## Table of Contents

1. [Prerequisites](#1-prerequisites)
2. [Project Structure Overview](#2-project-structure-overview)
3. [Database Setup (PostgreSQL)](#3-database-setup-postgresql)
4. [Backend Setup](#4-backend-setup)
5. [Frontend Setup](#5-frontend-setup)
6. [Environment Variables](#6-environment-variables)
7. [Get Your API Keys](#7-get-your-api-keys)
8. [Running the Project](#8-running-the-project)
9. [How the Analysis Flow Works](#9-how-the-analysis-flow-works)
10. [API Reference](#10-api-reference)
11. [Common Errors & Fixes](#11-common-errors--fixes)
12. [Deployment Notes](#12-deployment-notes)

---

## 1. Prerequisites

Install the following before starting:

| Tool        | Version  | How to install                        |
|-------------|----------|---------------------------------------|
| Node.js     | ≥ 18.x   | https://nodejs.org (use LTS)          |
| npm         | ≥ 9.x    | Comes with Node.js                    |
| PostgreSQL  | ≥ 14.x   | https://postgresql.org/download       |
| Git         | any      | https://git-scm.com                   |

Verify your installs:
```bash
node --version    # should print v18.x.x or higher
npm --version     # should print 9.x.x or higher
psql --version    # should print 14.x or higher
```

---

## 2. Project Structure Overview

```
Ai Resume Analayzer/
├── backend/
│   ├── src/
│   │   ├── config/          # DB, Claude AI, JWT config
│   │   ├── controllers/     # Request handlers (auth, resume, analysis)
│   │   ├── middleware/      # Auth, file upload, error handler, rate limiter
│   │   ├── models/          # DB schema reference files
│   │   ├── routes/          # Express route definitions
│   │   ├── services/        # Business logic (Claude AI, parser, analysis)
│   │   ├── utils/           # Logger, helpers, response formatter
│   │   ├── app.js           # Express app setup
│   │   └── server.js        # Server entry point
│   ├── uploads/             # Temporary uploaded files
│   ├── logs/                # Winston log files
│   ├── .env.example         # Environment variable template
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth/        # Login and Register forms
│   │   │   ├── Common/      # Button, Input, Modal, Loader
│   │   │   ├── Layout/      # Header, Footer
│   │   │   └── Resume/      # Upload, ScoreCard, SkillsMatch, Suggestions, BulletPoints
│   │   ├── context/         # AuthContext, AnalysisContext
│   │   ├── hooks/           # useAuth, useAnalysis
│   │   ├── pages/           # Home, Dashboard, Analysis, Login, Register
│   │   ├── services/        # api.js (Axios), authService, resumeService
│   │   ├── utils/           # helpers, constants
│   │   ├── App.jsx          # Routing
│   │   └── index.jsx        # React entry point
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── .gitignore
└── MANUAL_SETUP.md          # This file
```

---

## 3. Database Setup (PostgreSQL)

### 3.1 — Create the database

Open a terminal and run:

```bash
psql -U postgres
```

Inside the psql shell:
```sql
CREATE DATABASE resume_analyzer;
CREATE USER resume_user WITH PASSWORD 'yourpassword';
GRANT ALL PRIVILEGES ON DATABASE resume_analyzer TO resume_user;
\q
```

### 3.2 — Tables are created automatically

When the backend starts for the first time, it auto-creates three tables:

- **users** — stores registered users (id, name, email, password_hash, timestamps)
- **resumes** — stores uploaded resume files and extracted text
- **analyses** — stores all AI analysis results (score, skills, suggestions, bullet points)

You can verify tables were created by connecting to the DB:
```bash
psql -U resume_user -d resume_analyzer
\dt   # should list: users, resumes, analyses
```

---

## 4. Backend Setup

### 4.1 — Install dependencies

```bash
cd backend
npm install
```

This installs:
- `express` — web framework
- `@anthropic-ai/sdk` — Claude AI client
- `pdf-parse` — extracts text from PDF files
- `mammoth` — extracts text from .docx files
- `multer` — handles multipart/form-data (file uploads)
- `pg` — PostgreSQL client
- `jsonwebtoken` — JWT creation and verification
- `bcryptjs` — password hashing
- `helmet` — security HTTP headers
- `cors` — Cross-Origin Resource Sharing
- `morgan` — HTTP request logger
- `express-rate-limit` — API rate limiting
- `winston` — structured logging
- `uuid` — unique ID generation
- `joi` — input validation
- `dotenv` — loads `.env` file

### 4.2 — Create the .env file

```bash
cp .env.example .env
```

Then fill in your values (see Section 6 and Section 7).

### 4.3 — Create the logs directory

```bash
mkdir -p logs
```

---

## 5. Frontend Setup

### 5.1 — Install dependencies

```bash
cd frontend
npm install
```

This installs:
- `react` + `react-dom` — UI framework
- `react-router-dom` — client-side routing
- `axios` — HTTP client for API calls
- `recharts` — charts (used for ATS score radial bar)
- `react-hook-form` — form state management
- `lucide-react` — icon library
- `tailwindcss` — utility-first CSS framework
- `vite` — build tool and dev server

### 5.2 — Create the .env file

```bash
cp .env.example .env
```

The only required variable is:
```
VITE_API_URL=http://localhost:5000/api
```

---

## 6. Environment Variables

### Backend `.env`

```env
# Server
PORT=5000
NODE_ENV=development

# PostgreSQL
DB_HOST=localhost
DB_PORT=5432
DB_NAME=resume_analyzer
DB_USER=resume_user
DB_PASSWORD=yourpassword

# JWT — use a long random string in production
JWT_SECRET=change_this_to_a_long_random_string_in_production
JWT_EXPIRES_IN=7d

# Gemini AI
GEMINI_API_KEY=your_gemini_api_key_here

# File Upload
MAX_FILE_SIZE_MB=10
UPLOAD_DIR=uploads

# CORS
CLIENT_URL=http://localhost:5173
```

### Frontend `.env`

```env
VITE_API_URL=http://localhost:5000/api
```

---

## 7. Get Your API Keys

### Gemini API Key (Free)

1. Go to https://aistudio.google.com
2. Sign in with your Google account
3. Click **Get API Key** → **Create API Key**
4. Copy the key
5. Paste it as `GEMINI_API_KEY` in `backend/.env`

**Note:** The project uses `gemini-1.5-flash`. The free tier allows 15 requests/minute and 1 million tokens/minute — more than enough for development and moderate usage.

---

## 8. Running the Project

### Start the backend

```bash
cd backend
npm run dev
```

You should see:
```
info: PostgreSQL connected successfully
info: Database tables verified
info: Server running on port 3001 in development mode
```

### Start the frontend (new terminal window)

```bash
cd frontend
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms
➜  Local:   http://localhost:5173/
```

Open http://localhost:5173 in your browser.

### Verify the backend is running

```bash
curl http://localhost:3001/api/health
# Should return: {"status":"ok","timestamp":"..."}
```

---

## 9. How the Analysis Flow Works

Here is what happens step by step when a user analyzes a resume:

1. **User uploads** a `.pdf`, `.doc`, or `.docx` file plus a job description text
2. **Multer middleware** saves the file to `backend/uploads/` with a UUID filename
3. **Resume record** is inserted into the `resumes` table with file metadata
4. **parserService** reads the file and extracts plain text:
   - PDF: uses `pdf-parse` to extract text from PDF buffer
   - DOCX/DOC: uses `mammoth.extractRawText()` to get raw text
5. **claudeService** sends the resume text + job description to Claude AI with a structured prompt requesting JSON output
6. Claude returns a JSON object with:
   - `ats_score` — integer 0–100
   - `score_breakdown` — keyword match, skills relevance, experience match, education match
   - `matched_skills` — array of skills present in both resume and JD
   - `missing_skills` — array of important skills from JD not in resume
   - `suggestions` — array of improvement tips
   - `improved_bullet_points` — array of {original, improved} pairs
   - `summary` — short overall assessment
7. **analysisService** saves the parsed result to the `analyses` table
8. **Frontend** receives the analysis ID, navigates to `/analysis/:id`, and renders the full results

---

## 10. API Reference

All endpoints are prefixed with `/api`.

### Auth

| Method | Path              | Auth | Body                        | Description             |
|--------|-------------------|------|-----------------------------|-------------------------|
| POST   | `/auth/register`  | No   | `{name, email, password}`   | Register a new user     |
| POST   | `/auth/login`     | No   | `{email, password}`         | Login, returns JWT      |
| GET    | `/auth/me`        | Yes  | —                           | Get current user        |

### Analysis

| Method | Path              | Auth | Body / Params               | Description                     |
|--------|-------------------|------|-----------------------------|----------------------------------|
| POST   | `/analysis`       | Yes  | multipart: `resume` + `jobDescription` | Run a new analysis   |
| GET    | `/analysis`       | Yes  | query: `page`, `limit`      | List analysis history            |
| GET    | `/analysis/:id`   | Yes  | —                           | Get one analysis by ID           |
| DELETE | `/analysis/:id`   | Yes  | —                           | Delete an analysis               |

### Resume

| Method | Path              | Auth | Description                  |
|--------|-------------------|------|------------------------------|
| POST   | `/resume/upload`  | Yes  | Upload a resume file only    |
| GET    | `/resume`         | Yes  | List user's uploaded resumes |
| DELETE | `/resume/:id`     | Yes  | Delete a resume              |

### Request Headers for authenticated routes

```
Authorization: Bearer <your_jwt_token>
```

---

## 11. Common Errors & Fixes

### "Cannot connect to PostgreSQL"
- Make sure PostgreSQL is running: `pg_ctl status` or check your system services
- Verify DB credentials in `.env` match what you created in step 3
- Try connecting manually: `psql -U resume_user -d resume_analyzer`

### "ANTHROPIC_API_KEY not valid"
- Double-check the key in `backend/.env` starts with `sk-ant-`
- Ensure no trailing spaces in the `.env` file
- Check your Anthropic account has active API credits

### "File upload failed — Only PDF and Word documents allowed"
- The frontend validates file type before upload
- Accepted MIME types: `application/pdf`, `application/msword`, `application/vnd.openxmlformats-officedocument.wordprocessingml.document`

### "PDF parse error — no text extracted"
- Some PDFs are image-based (scanned). These cannot be parsed — the user needs a text-based PDF
- Try opening the PDF and selecting text to verify it's text-based

### "CORS error in browser"
- Make sure `CLIENT_URL` in `backend/.env` matches the exact frontend origin (e.g., `http://localhost:5173`)
- Do not add a trailing slash

### "JWT malformed / Invalid token"
- Clear `localStorage` in the browser developer tools and log in again
- Ensure `JWT_SECRET` has not changed since the token was issued

### Frontend shows blank page
- Check the browser console for errors
- Make sure `VITE_API_URL` in `frontend/.env` points to the correct backend URL
- Ensure the backend is running before the frontend tries to fetch data

---

## 12. Deployment Notes

### Backend (e.g., Railway, Render, Heroku)

1. Set all environment variables in the hosting platform's dashboard
2. Change `NODE_ENV=production`
3. The `uploads/` folder is ephemeral on most platforms — consider using S3 or Cloudinary for persistent file storage
4. Use a managed PostgreSQL service (e.g., Supabase, Neon, Railway Postgres)

### Frontend (e.g., Vercel, Netlify)

1. Set `VITE_API_URL` to your deployed backend URL
2. Build command: `npm run build`
3. Output directory: `dist`
4. Configure rewrites so all routes serve `index.html` (SPA routing):
   - Vercel: add `vercel.json` with `{"rewrites": [{"source": "/(.*)", "destination": "/index.html"}]}`
   - Netlify: add `public/_redirects` with `/* /index.html 200`

### Security checklist for production

- [ ] Change `JWT_SECRET` to a long random string (32+ chars)
- [ ] Set `NODE_ENV=production`
- [ ] Enable HTTPS on both frontend and backend
- [ ] Restrict `CLIENT_URL` to your actual frontend domain
- [ ] Consider storing uploaded files in S3 instead of the local filesystem
- [ ] Review rate limits in `rateLimiter.js` to match your expected traffic
- [ ] Set up database backups
