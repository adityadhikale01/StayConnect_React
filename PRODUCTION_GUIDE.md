# StayConnect Production & Configuration Guide (Beginner-Friendly)

This guide walks you step-by-step from local development to a live, secure production deployment of **StayConnect**. Every setting, service, and environment variable you need to configure is explained clearly below.

---

## 1. Architecture Overview (What Gets Deployed)

StayConnect has 4 connected parts:

1. **Frontend (React + Vite SPA)** — Deployed to a static/SPA host such as **Vercel** or **Netlify**.
2. **Backend API (Node.js + Express 5)** — Deployed to a Node host such as **Render**, **Railway**, or a VPS.
3. **Database (MongoDB Atlas)** — Managed cloud MongoDB storing Users, Listings, Bookings, and Reviews.
4. **Media Storage (Cloudinary)** — Stores property images uploaded through listing forms (up to 5 MB; `.jpg`, `.jpeg`, `.png`, `.webp`).
5. **Geocoding & Maps (OpenStreetMap Nominatim + Leaflet)** — Already configured in `backend/utils/geoCodeing.js` with an 8-second timeout and rate-limit handling (no API key required).

---

## 2. Step-by-Step Third-Party Service Setup

### A. MongoDB Atlas (Database)
1. Sign in at [MongoDB Atlas](https://www.mongodb.com/atlas) and create a free **M0 Cluster**.
2. **Create a Database User**:
   - Go to **Security → Database Access → Add New Database User**.
   - Choose Password authentication, create a username/password (avoid special characters like `@` or `#` in the password, or URL-encode them), and grant **Read and write to any database**.
3. **Configure Network Access (IP Whitelist)**:
   - Go to **Security → Network Access → Add IP Address**.
   - For **local development**: click **Add Current IP Address**.
   - For **cloud hosting (Render / Railway / etc.)**: cloud providers use dynamic IP addresses, so select **Allow Access from Anywhere (`0.0.0.0/0`)** (your database remains protected by your strong username & password).
4. **Copy Your Connection String (`MONGO_URI`)**:
   - Click **Connect → Drivers → Node.js** and copy the URI.
   - Insert your password and database name (`stayconnect`) right before `?`:
     ```text
     mongodb+srv://<db_username>:<db_password>@<cluster-url>/stayconnect?retryWrites=true&w=majority
     ```

### B. Cloudinary (Image Storage)
1. Create a free account at [Cloudinary](https://cloudinary.com/).
2. Open your **Programmable Media Dashboard**.
3. Copy these three values:
   - **Cloud Name** → `CLOUDINARY_CLOUD_NAME`
   - **API Key** → `CLOUDINARY_API_KEY`
   - **API Secret** → `CLOUDINARY_API_SECRET`
4. Keep your API Secret private — never put Cloudinary secrets inside `frontend/`.

### C. Generate Secure JWT Secrets
Never reuse sample secrets like `mySuperSecretKey` in production. Generate two unique 64-byte random hex secrets in your terminal:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Run it **twice**:
- First output → `ACCESS_TOKEN_SECRET`
- Second output → `REFRESH_TOKEN_SECRET`

---

## 3. Complete Environment Variable Reference

### Backend Variables (`backend/.env` locally, or Hosting Dashboard in production)

Use `backend/example.env` as your template:

| Variable | Example (Local Dev) | Example (Production) | Purpose & Rules |
| --- | --- | --- | --- |
| `PORT` | `3000` | *(Auto-assigned by Render/Railway, or `3000` on VPS)* | Port the Express server listens on when `NODE_ENV=production`. Locally defaults to `3000`. |
| `NODE_ENV` | `development` | `production` | **Crucial!** Setting `production` enables `trust proxy`, `secure: true` + `sameSite: "none"` refresh cookies across domains, and hides internal stack errors. |
| `MONGO_URI` | `mongodb+srv://...` | `mongodb+srv://...` | Full MongoDB connection string with database name (`/stayconnect`). |
| `ACCESS_TOKEN_SECRET` | 64+ char random string | 64+ char random string | Signs short-lived access JWTs. |
| `ACCESS_TOKEN_EXPIRES` | `10m` | `10m` (or `15m`) | Access token lifetime (`10m` = 10 minutes). |
| `REFRESH_TOKEN_SECRET` | Different 64+ char string | Different 64+ char string | Signs long-lived HTTP-only refresh cookie JWTs. |
| `REFRESH_TOKEN_EXPIRES` | `7d` | `7d` | Refresh token lifetime (`7d` = 7 days). |
| `ADMIN_PASSWORD` | `StrongAdmin@123` | `StrongAdmin@123` | Password used ONLY when running `npm run seed` to create the admin account. |
| `CLIENT_URL` | `http://localhost:5173` | `https://your-app.vercel.app` | Exact frontend URL(s) allowed by CORS. **No trailing slash `/`**! Supports comma-separated URLs (`https://app.vercel.app,http://localhost:5173`). |
| `CLOUDINARY_CLOUD_NAME` | `your_cloud_name` | `your_cloud_name` | Cloudinary cloud name (`backend/config/cloudinary.config.js`). |
| `CLOUDINARY_API_KEY` | `123456789012345` | `123456789012345` | Cloudinary API key. |
| `CLOUDINARY_API_SECRET` | `your_api_secret` | `your_api_secret` | Cloudinary API secret. |

### Frontend Variables (`frontend/.env` locally, or Vercel/Netlify Env Vars in production)

Use `frontend/example.env` as your template:

| Variable | Local Dev Value | Production Value | Notes |
| --- | --- | --- | --- |
| `VITE_API_URL` | `http://localhost:3000` | `https://your-backend.onrender.com` | Must point to your live backend URL. **Do NOT put a trailing `/` at the end.** |

> Important: Vite embeds `VITE_*` variables at **build time**. Whenever you change `VITE_API_URL` in Vercel/Netlify, trigger a **Redeploy** so the compiled bundle picks up the new URL.

---

## 4. Deploying to Production (Step-by-Step)

### Step 1: Push Your Code to GitHub
Make sure your `.env` files are **NOT** committed (`.gitignore` already ignores `.env`). Only `example.env` files should be in Git.

### Step 2: Deploy the Backend (Render Example)
1. Go to [Render](https://render.com/) → **New + → Web Service** → Connect your GitHub repository.
2. Configure the service:
   - **Root Directory**: `backend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start` *(runs `node server.js`)*
3. Open **Environment → Add Environment Variable** and add all variables from Section 3 (`NODE_ENV=production`, `MONGO_URI`, JWT secrets, Cloudinary credentials, `ADMIN_PASSWORD`, and temporarily `CLIENT_URL=http://localhost:5173`).
4. Click **Deploy Web Service**.
5. Once live, copy your backend URL (e.g. `https://stayconnect-api.onrender.com`) and verify it in your browser:
   - Open `https://stayconnect-api.onrender.com/health`
   - Expected JSON response:
     ```json
     { "success": true, "status": "ok", "database": "connected" }
     ```

### Step 3: Deploy the Frontend (Vercel Example)
1. Go to [Vercel](https://vercel.com/) → **Add New → Project** → Import the same repository.
2. Configure the project:
   - **Root Directory**: `frontend`
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Under **Environment Variables**, add:
   - `VITE_API_URL` = `https://stayconnect-api.onrender.com` *(your exact Render URL from Step 2, no trailing slash)*
4. Click **Deploy**.
   - Note: `frontend/vercel.json` (and `frontend/public/_redirects` for Netlify/Render Static Sites) is already included so refreshing deep links like `/listings`, `/profile`, or `/listings/:id` works without 404 errors.

### Step 4: Connect Backend CORS to Your Live Frontend URL
1. Copy your deployed Vercel URL (e.g. `https://stayconnect.vercel.app`).
2. Go back to Render → **Backend Service → Environment**.
3. Update `CLIENT_URL` to:
   ```text
   https://stayconnect.vercel.app
   ```
   *(No trailing `/`!)*
4. Save and let Render restart the backend.

### Step 5: Seed Initial Demo Data (Fresh Database Only!)
> **Warning**: `backend/init/seed.js` deletes all existing `Review`, `Listing`, and `User` documents before inserting demo records! **Never** run it against a database that already has real user data.

To populate a brand-new empty production database once:
1. Temporarily ensure your local `backend/.env` has your production `MONGO_URI` and desired `ADMIN_PASSWORD`.
2. Run:
   ```bash
   cd backend
   npm run seed
   ```
3. Verify the seeded admin, host, and listings appear on your live site!

---

## 5. Production Verification Checklist

After deploying, test every core flow on your live URL:
- [ ] `GET /health` returns `"database": "connected"`.
- [ ] Home page loads and clicking a Featured Destination opens `/listings?search=...`.
- [ ] Refreshing `/listings` or `/login` directly in the browser does **not** return a 404 page.
- [ ] Signing up creates a user (validation errors show clearly if password rules aren't met).
- [ ] Signing in stores the user session, shows the user's name/initial avatar in the navbar, and stays logged in on protected pages even after 10+ minutes (silent cookie refresh works).
- [ ] Creating a listing uploads the image to Cloudinary and plots the marker on the Leaflet map.
- [ ] Booking a listing calculates nights & total, prevents overlapping dates, and appears under **Profile → My Bookings**.

---

## 6. Beginner Troubleshooting Guide

| Symptom | Likely Cause | Fix |
| --- | --- | --- |
| `CORS policy: No 'Access-Control-Allow-Origin'` in browser console | `CLIENT_URL` on backend doesn't match frontend URL exactly (e.g., extra trailing `/` or `http` vs `https`). | Set `CLIENT_URL=https://your-exact-frontend-domain.vercel.app` with **no trailing slash**. |
| User gets logged out immediately on page action / refresh (`401` on `/users/refresh`) | `NODE_ENV` is not set to `production` when frontend & backend are on different domains. | Set `NODE_ENV=production` on the backend so refresh cookies use `secure: true` and `sameSite: "none"`. |
| `503 Database service is temporarily unavailable` | MongoDB Atlas IP whitelist blocks your server's IP or `MONGO_URI` password has unencoded special characters. | Add `0.0.0.0/0` in MongoDB Atlas Network Access and verify `MONGO_URI`. |
| `404 Not Found` when refreshing `/listings` on Vercel/Netlify | Missing SPA rewrite rules on static host. | Ensure `frontend/vercel.json` (Vercel) or `frontend/public/_redirects` (Netlify) is deployed. |
| Image upload fails (`400` or `502`) | File > 5 MB, unsupported format, or missing Cloudinary env vars. | Upload `.jpg`, `.jpeg`, `.png`, or `.webp` under 5 MB and verify all 3 `CLOUDINARY_*` keys on backend. |
| `"Could not find coordinates for that location"` on creating listing | OpenStreetMap Nominatim couldn't match the location text. | Enter a clear city/region name (e.g., `"Goa, India"` or `"Manali, Himachal Pradesh"`). |
| Frontend still calls `http://localhost:3000` in production | `VITE_API_URL` was added after building, or missing from hosting platform. | Set `VITE_API_URL` in Vercel/Netlify environment variables and **redeploy** to rebuild `dist/`. |
