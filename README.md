# StayConnect

StayConnect is a full-stack vacation rental and hospitality platform built with the MERN stack and **React Router v7 Data Mode**. It delivers a fast, polished experience for discovering stays, filtering properties, checking date availability, booking reservations, managing host listings, leaving verified reviews, and overseeing platform operations through an Admin Dashboard.

## Project Preview

Here are visual highlights from the application:

![StayConnect landing view](./frontend/public/assets/Screenshot%202026-07-25%20204332.png)

![StayConnect property listings](./frontend/public/assets/Screenshot%202026-07-25%20203732.png)

![StayConnect property experience](./frontend/public/assets/property-page1.png)
![StayConnect property experience](./frontend/public/assets/propertyPage2.png)

---

## Core Features

- **Authentication & Role-Based Access**: JWT access tokens paired with HTTP-only refresh token cookies, silent token refresh (`fetchWithAuth`), protected routes (`ProtectedRoute`), and `user` / `host` / `admin` roles.
- **Property Discovery & Fast Filtering**: React Router Data Mode streaming (`<Suspense>` + `<Await>`) with shimmer skeletons on cold load, stale-while-revalidate client caching (`listingsCache.js`), hover prefetching, and instant search/category/country/price/guest/sort filtering.
- **Property Booking & Reservation Engine**: Real-time date conflict checking, dynamic night/room/guest price calculation, server-side total validation, booking confirmation receipts, booked-date display, and trip cancellation.
- **Listing CRUD & Geocoding**: Create, edit, and delete stays with Cloudinary image uploads (`multer-storage-cloudinary`), amenity tagging, and automatic OpenStreetMap Nominatim geocoding (`geoCodeing.js`) rendered via Leaflet maps.
- **Reviews & Ratings**: Authenticated guests can submit star ratings and reviews or delete their own reviews, with automatic average rating aggregation.
- **Dynamic User Avatars**: Shared `<UserAvatar />` component displays user profile photos when available and automatically falls back to deterministic, color-coded initial badges across the navbar, profile, host cards, review cards, and admin tables.
- **Wishlist & Sharing**: Persistent local wishlist saves synced live across listing cards, detail headers, and navbar counters, plus one-click URL sharing.
- **Profile & Host Dashboard**: Tabbed dashboard for **My Bookings**, **My Listings**, and **Guest Reservations** with host review stats.
- **Admin Oversight Panel**: Platform-wide stats and responsive tables for **Users**, **Listings**, **Bookings**, and **Reviews**.

---

## Tech Stack

### Frontend
- React 19 + Vite 8
- React Router DOM v7 (`createBrowserRouter` Data Mode: `loader`, `action`, `useFetcher`, `useSubmit`, `<Await>`, `<Suspense>`, `errorElement`)
- Material UI (`@mui/material`, `@mui/icons-material`) & Lucide React (`lucide-react`) & React Icons
- Leaflet & React Leaflet (`leaflet`, `react-leaflet`)
- Vanilla modular CSS co-located per component/page

### Backend
- Node.js & Express 5 (`type: "module"`)
- MongoDB & Mongoose 9
- Joi validation (`joi`)
- Authentication & security: `jsonwebtoken`, `bcryptjs`, `cookie-parser`, `cors`
- Media & logging: `cloudinary`, `multer`, `multer-storage-cloudinary`, `morgan`

---

## Coding Style & Architecture Conventions

StayConnect follows a consistent, modular pattern across both backend and frontend so new features plug in predictably without tangling concerns.

### 1. Backend: Feature-Based Modular Architecture
Every domain entity lives under `backend/features/<feature>/` and follows this separation of responsibilities:

| File Pattern | Responsibility |
| --- | --- |
| `*Model.js` | Mongoose schema, indexes, references, and cascade hooks (e.g., `findOneAndDelete` cleaning up reviews and bookings). |
| `*Schema.js` | Joi validation schema with explicit custom error messages per field. |
| `validate*.js` | Express middleware running `schema.validate(req.body, { abortEarly: false, stripUnknown: true })` and returning structured `{ success: false, message, errors }`. |
| `*Controller.js` | Pure async request handlers using `.lean()` on read-heavy queries for fast serialization and clean response envelopes (`{ success, message, ...data }`). |
| `*Routes.js` | Express Router wiring `authMiddleware`, ownership/role guards (`isListingOwner`, `isReviewOwner`, `verifyAdmin`), Multer upload middleware, validation middleware, and `WrapAsync(handler)`. |

**Key Backend Patterns:**
- **Async Error Propagation**: Every async controller is wrapped with `WrapAsync` (`backend/utils/WrapAsync.js`), forwarding unexpected rejections to the global Express error middleware in `backend/server.js`.
- **Auth & Token Lifecycle**: `authMiddleware` verifies the `Authorization: Bearer <token>` access JWT and populates `req.user = { id }`. Refresh tokens are issued as `httpOnly`, `sameSite: "lax"` cookies and rotated via `POST /users/refresh`.
- **Server-Side Integrity**: Sensitive fields like booking `totalPrice`, `nights`, `pricePerNight`, and listing `owner` / `geometry` coordinates are computed or enforced on the server rather than trusting client inputs.

### 2. Frontend: React Router Data Mode + Co-Located UI Components
The frontend avoids ad-hoc `useEffect` data fetching inside page components. Instead, all data fetching and mutations flow through React Router v7 Data Mode:

- **Route Definitions (`frontend/src/app/routes/`)**: Modular domain route arrays (`landingRoutes`, `authRoutes`, `listingRoutes`, `reviewRoutes`, `profileRoutes`, `adminRoute`) combined in `routes/index.jsx` and mounted inside `createBrowserRouter` in `app/router.jsx` with a root `<Layout />` and `<ErrorPage />` boundary.
- **Loaders (`frontend/src/loaders/`)**:
  - Public and authenticated loaders fetch API data before/during navigation (`fetchWithAuth` automatically retries once on `401` by calling `POST /users/refresh`).
  - `AllListingsLoader.jsx` + `utils/listingsCache.js` implements **React Router streaming + stale-while-revalidate caching**: cold loads return an unawaited promise rendered via `<Suspense>` + `<Await>` with skeleton cards, while subsequent filter/sort/search changes resolve immediately from the client cache and mutations call `invalidateListingsCache()`.
  - Errors throw `Response` objects (for HTTP status handling in `ErrorPage`) or `Error(..., { cause: error })`.
- **Actions & Fetchers (`frontend/src/actions/`)**:
  - Page-level mutations (`loginAction`, `registerAction`, `createListingAction`, `updateListingAction`, `deleteListingAction`) handle `<Form method="post">` submissions, return `400` validation `{ errors, message }` objects back to `useActionData()`, or `redirect()` on success.
  - Inline mutations (`bookThePropertyAction`, `cancelBookingAction`, `createReviewAction`, `deleteReviewAction`) integrate with `useFetcher()` / `useSubmit()` so cards update in place and React Router automatically revalidates parent loaders.
- **Auth State (`frontend/src/auth/`)**:
  - `authContextDef.js` defines `AuthContext`, `authContext.jsx` initializes state lazily from `localStorage` via `authStorage.jsx`, and `useAuth.jsx` exposes `currentUser`, `isAuthenticated`, `login`, and `logout`.
- **Styling & Component Conventions**:
  - All React source files use `.jsx` with default exports for components and named exports for loaders, actions, and helpers.
  - Stylesheets are co-located alongside their `.jsx` file using a shared color system: primary blue (`#2563eb` / `#1d4ed8`), brand coral (`#ff385c`), dark navy-slate (`#0f172a`), crisp white surfaces (`#ffffff`), and light slate backgrounds (`#f8fafc`).
  - Shared UI primitives like `<UserAvatar />` and `<ErrorBlock />` ensure consistent fallbacks and validation feedback across all pages.

---

## Project Structure

```text
backend/
  config/
    cloudinary.config.js
    db.js
  features/
    admin/
      adminController.js
      adminRoute.js
      verifyAdmin.js
    bookings/
      bookingController.js
      bookingModel.js
      bookingRoutes.js
      bookingSchema.js
      validateBooking.js
    listings/
      isListingOwner.js
      listingController.js
      listingModel.js
      listingRoutes.js
      listingSchema.js
      validateListing.js
    reviews/
      isReviewOwner.js
      reviewController.js
      reviewModel.js
      reviewRouter.js
    user/
      userController.js
      userRoutes.js
      users.js
      userSchema.js
      validateUser.js
  init/
    data.js
    seed.js
  middleware/
    authMiddleware.js
  utils/
    ExpressError.js
    geoCodeing.js
    HostStats.js
    listingReviewsStats.js
    tokenUtils.js
    WrapAsync.js
  example.env
  package.json
  server.js

frontend/
  public/assets/
  src/
    actions/
      bookThePropertyAction.jsx
      cancelBookingAction.jsx
      createListingAction.jsx
      createReviewAction.jsx
      deleteListingAction.jsx
      deleteReviewAction.jsx
      loginAction.jsx
      registerAction.jsx
      updateListingAction.jsx
    app/
      router.jsx
      routes/
        adminRoute.jsx
        authRoutes.jsx
        index.jsx
        landingRoutes.jsx
        listingRoutes.jsx
        profileRoutes.jsx
        reviewRoutes.jsx
    auth/
      authApi.jsx
      authContext.jsx
      authContextDef.js
      authStorage.jsx
      fetchWithAuth.jsx
      ProtectedRoute.jsx
      useAuth.jsx
    components/
      cards/
        BookingCard/
        HostCard/
        ListingCard/
      common/
        UserAvatar/
      errorBlock/
      Layout/
        Footer/
        Navbar/
      Listing/
        aminities/
        featuredListings/
        filter/
        Hero/
        ListingForm/
        ListingHeader/
        ListingsImageBar/
      map/
      Review/
    loaders/
      adminLoader.jsx
      AllListingsLoader.jsx
      LandingPageLoader.jsx
      ListingDetailLoader.jsx
      ProfiledataLoader.jsx
    pages/
      AdminPage/
      AllListingsPage/
      ErrorPage/
      InfoPage/
      LandingPage/
      ListingDetailPage/
      LoginPage/
      NewListing/
      ProfilePage/
      RegisterPage/
      updateListing/
    utils/
      filterLogic.jsx
      leafletIcon.jsx
      listingsCache.js
      logoutRequest.jsx
      wishlistStorage.jsx
    App.jsx
    index.css
    main.jsx
  index.html
  package.json
```

---

## API Overview

| Domain | Method & Endpoint | Auth / Guard | Purpose |
| --- | --- | --- | --- |
| Home | `GET /home` | Public | Fetch featured listings |
| Users | `POST /users/register` | Public + `validateUser` | Register a new user |
| Users | `POST /users/login` | Public | Login & issue access + refresh cookie |
| Users | `POST /users/logout` | Public | Clear refresh token cookie |
| Users | `POST /users/refresh` | Cookie | Issue a fresh access token |
| Users | `GET /users/profile` | `authMiddleware` | Fetch profile, host stats, listings & bookings |
| Listings | `GET /listings` | Public | Fetch all listings with average ratings |
| Listings | `POST /listings` | `authMiddleware` + `validateListing` | Create listing with image & geocoding |
| Listings | `GET /listings/:id` | Public | Fetch listing details, reviews & booked dates |
| Listings | `PUT /listings/:id` | `authMiddleware` + `isListingOwner` | Update listing & re-geocode if needed |
| Listings | `DELETE /listings/:id` | `authMiddleware` + `isListingOwner` | Delete listing, image, reviews & bookings |
| Bookings | `GET /listings/:id/bookings` | Public | Fetch active reserved date ranges for a listing |
| Bookings | `POST /listings/:id/bookings` | `authMiddleware` + `validateBooking` | Create booking with overlap & guest checks |
| Bookings | `GET /bookings/my` | `authMiddleware` | Fetch logged-in user's bookings |
| Bookings | `PATCH /bookings/:bookingId/cancel` | `authMiddleware` (Guest or Host) | Cancel a confirmed booking |
| Reviews | `POST /listings/:id/reviews` | `authMiddleware` | Add review to a listing |
| Reviews | `DELETE /listings/:id/reviews/:reviewId` | `authMiddleware` + `isReviewOwner` | Delete a user's review |
| Admin | `GET /admin` | `authMiddleware` + `verifyAdmin` | Fetch platform stats, users, listings, bookings & reviews |

---

## Getting Started

> Ready to deploy? See the step-by-step **[Production & Configuration Guide](./PRODUCTION_GUIDE.md)** for MongoDB Atlas, Cloudinary, JWT secrets, CORS/cookie configuration, Vercel/Render deployment, and troubleshooting.

### Prerequisites

- Node.js 18+
- npm
- A MongoDB instance or MongoDB Atlas connection string
- A Cloudinary account for property image uploads

### 1. Clone & Install Dependencies

```bash
git clone <your-repository-url>
cd Stayconnect_v3

cd backend
npm install

cd ../frontend
npm install
```

### 2. Configure Environment Variables

Create `backend/.env` using `backend/example.env` as a template:

```env
MONGO_URI=your_mongodb_connection_string
ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRES=10m
REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRES=7d
ADMIN_PASSWORD=your_seed_admin_password
CLIENT_URL=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:3000
```

> Note: `backend/server.js` listens on port `3000` by default, and `CLIENT_URL` must match your frontend origin (`http://localhost:5173`) for CORS and refresh-token cookies to work properly.

### 3. Seed Demo Data (Optional)

```bash
cd backend
npm run seed
```

### 4. Run the Application

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend:

```bash
cd frontend
npm run dev
```

- **Frontend**: `http://localhost:5173`
- **Backend API**: `http://localhost:3000`

---

## Available Scripts

### Backend (`backend/`)
- `npm run dev` — Start the Express server with `nodemon`
- `npm run seed` — Reset and seed demo users, listings, and reviews

### Frontend (`frontend/`)
- `npm run dev` — Start the Vite development server
- `npm run build` — Build the production bundle into `dist/`
- `npm run lint` — Run ESLint across the frontend codebase
- `npm run preview` — Preview the production build locally
