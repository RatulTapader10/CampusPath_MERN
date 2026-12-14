# CampusPath MERN
Node.js 22+ and MongoDB Community Server or Atlas required. No Java or paid API.

Windows PowerShell (from this folder):

```
Copy-Item .env.example .env
notepad .env
```
Set a unique JWT_SECRET (generate using `[guid]::NewGuid().ToString('N') + [guid]::NewGuid().ToString('N')`), admin email and strong admin password. Set `MONGODB_URI` to the database for this app. The forgot-password setup defaults to Gmail SMTP (`smtp.gmail.com`, port `587`). Set `SMTP_USER` to your Gmail address and `SMTP_PASSWORD` to a Gmail App Password; `SMTP_FROM` is optional and defaults to `SMTP_USER`. Set `APP_BASE_URL` to the frontend URL. Save. Keep .env private. Start MongoDB if local.

```
npm install
npm run dev
```
Open http://localhost:5173. API uses port 3000. Admin is seeded on first startup; changing .env does not reset existing passwords. New database campuspath_mern avoids touching the old Java project's data.

The development launcher checks the API health/version before reusing a running server. If an older or unrelated service occupies the configured API port, it starts the current API on a free fallback port and points Vite at it.

Production: `npm install`, `npm run build`, `npm start`; open port 3000. Render Node web service: build `npm install && npm run build`, start `npm start`, set MONGODB_URI (Atlas), JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD, SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, SMTP_FROM, and APP_BASE_URL in dashboard. Use an HTTPS APP_BASE_URL in production. Restrict Atlas access to hosting outbound IPs. Do not commit .env. Free hosting limits may apply.

Features: student/company registration, admin approval, drive publishing, eligibility checks, applications, a professional campus feed with posts, reactions, comments, member profiles, and connection invitations, automatically generated aptitude quizzes with automatic scoring, role-based coding challenge prompts, interview preparation questions generated from local templates, and one-time password reset links delivered by configured SMTP. Reset links expire after 15 minutes, are rate-limited per account, and invalidate existing sessions. Employers can edit/regenerate generated content before publishing. Students and administrators can explore a clearly labeled showcase of fictional sample employers and roles; those examples are not live vacancies and cannot accept applications. Coding submissions are stored as text for manual review and are never executed by the application. Mock interviews can be scheduled by the company; generated preparation questions are visible to students on the drive. Companies must be approved by an administrator before publishing. This is a fresh implementation, not a migration of the Java code. Test locally before public use; production hardening (rate limits, audit logs, security review) recommended.
