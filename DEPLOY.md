# Deployment

Two parts, and only one of them is a normal Vercel deploy. Read the SQLite note before you promise anyone a live link.

## The constraint

The database is SQLite, which is a file on disk. Vercel's serverless functions run on a read-only filesystem with no persistent disk, so the API cannot keep data there. Any of these works:

1. **Frontend on Vercel, API on a host with a disk.** Recommended. Render or Railway with a persistent volume mounted at the path in `DATABASE_PATH`.
2. **Both on one host with a disk.** Build the frontend, serve `frontend/dist` as static files from Express, deploy the whole thing as one service. One URL, no CORS, no split env vars. This needs a few lines in `server.ts` to serve static files, so treat it as a change, not a switch.
3. **Frontend only.** Deploy the static build and leave the API running locally. The link shows the UI, not a working app, so say that plainly if you do it.

## 1. Push the repository

```bash
git remote add origin https://github.com/<your-username>/event-ticket-booking-kata.git
git branch -M main
git push -u origin main
```

The first commit must be dated after you received the assessment, and the repository has to be public for the link route in the submission form to work.

## 2. Deploy the frontend to Vercel

1. vercel.com, **Add New**, **Project**, import the repository.
2. **Root Directory**: `frontend`. Vercel detects Vite and fills the build command and output directory (`dist`).
3. **Environment variable**: `VITE_API_URL` set to the API's public URL plus `/api`, for example `https://ticketbox-api.onrender.com/api`. Vite bakes this in at build time, so setting it after a build means rebuilding.
4. `frontend/vercel.json` is already in the repository. It rewrites every path to `index.html`, which is what keeps `/bookings` and `/admin` working when someone refreshes the page. Without it those two URLs 404 on a static host.
5. Deploy, open the URL, sign in with the seeded admin and create something. If the dashboard is empty and the console shows 404s on `/api/events`, the env var is wrong or the API is asleep.

## 3. Deploy the API somewhere with a disk

On Render:

1. **New**, **Web Service**, same repository.
2. **Root Directory**: `backend`.
3. Build command: `npm install && npm run build`. Start command: `npm start`.
4. **Environment variables**:
   - `JWT_SECRET`: a long random string, not the example one.
   - `JWT_EXPIRES_IN`: `1h`.
   - `DATABASE_PATH`: a path on the mounted disk, for example `/var/data/app.db`.
5. **Disk**: add one, mount it at `/var/data`, 1 GB is plenty.
6. After the first deploy, run the migration and the seed once from the shell: `npm run migrate && npm run seed`. The seed creates the demo accounts, so either keep them and say so, or change the passwords.
7. Set `PORT` only if the host requires it. Render injects one and `server.ts` already reads `process.env.PORT`.

Railway is the same shape: root `backend`, the same start command, a volume mounted at the same `DATABASE_PATH`, and the same two commands once.

CORS: `app.ts` uses `cors()` with no origin restriction, so the Vercel domain can call the API directly. If you tighten that later, add the Vercel domain to the allow list before you do.

## 4. Check it end to end

From a private browser window, on the deployed URL:

1. Register a new account. You land on the dashboard with the seeded events.
2. Search for something, filter by category.
3. Book two tickets and check the seat count drops.
4. Open **My bookings**, cancel, and check the seats come back.
5. Sign in as the admin, create an event, add seats, delete it.

If any of those fail, fix it or drop the link. A demo that errors is worse than no demo.

## 5. What goes in the submission form

| Field | Value |
| --- | --- |
| Assessment Submission Link | the public repository URL |
| Any Other Relevant Link | the Vercel URL, only if step 4 passed |
| Resume | the PDF, max 100 MB |
