# StayConnect

[Deployed link ]:(https://stay-connect-react-ffme.vercel.app/)

StayConnect is a modern full-stack vacation rental platform built to deliver a polished experience for discovering, exploring, and reviewing stays. The project combines a clean React-based frontend with a robust Express and MongoDB backend, reflecting a strong foundation in modern web application architecture, modular design, and user-focused product development.

## Project Preview

Here are a few visual highlights from the application:

![StayConnect landing view](./frontend/public/assets/Screenshot%202026-07-25%20204332.png)

![StayConnect property listings](./frontend/public/assets/Screenshot%202026-07-25%20203732.png)

![StayConnect property experience](./frontend/public/assets/property-page1.png)
![StayConnect property experience](./frontend/public/assets/propertyPage2.png)

## Why This Project Stands Out

This project is more than a demo app. It demonstrates:

- a production level folder structure with clear separation between frontend and backend responsibilities (feature based Architecture)
- secure authentication flows with JWT and cookie-based session handling
- scalable API design for listings, users, reviews, and admin operations
- media handling through Cloudinary for a richer property experience
- a modern UI built with reusable components and route-based organization

## Core Features

- Secure user authentication and role-aware access
- Property listing creation, update, and deletion workflows
- Review and feedback system for listings
- Admin management flows for platform oversight
- Interactive map-based exploration with Leaflet
- Cloudinary-powered image uploads and media support
- Responsive, component-driven frontend experience

## Tech Stack

### Frontend
- React 19
- Vite
- React Router DOM
- Material UI and Emotion
- Leaflet and React Leaflet
- Lucide React

### Backend
- Node.js
- Express 5
- MongoDB with Mongoose
- JWT, bcryptjs, and cookie-parser
- Joi validation
- Cloudinary and multer

## Project Architecture

The application is organized with a clean layered architecture:

- Frontend layer: handles UI rendering, route navigation, and user interaction
- Backend layer: exposes structured API routes for core business logic
- Data layer: uses MongoDB for persistence of users, listings, and reviews
- Media layer: integrates Cloudinary for property image storage and delivery

This design makes the project easier to scale, extend, and maintain as new features are added.

## Project Structure

```bash
backend/
  config/
  features/
  init/
  middleware/
  utils/
  server.js

frontend/
  src/
    actions/
    app/
    auth/
    components/
    loaders/
    pages/
    utils/
```

## Getting Started

### Prerequisites

Make sure the following are installed:

- Node.js 18+
- npm
- A MongoDB instance or MongoDB Atlas connection string

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd Stayconnect_v3
```

### 2. Install Dependencies

```bash
cd backend
npm install

cd ../frontend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the backend folder by copying the values from [backend/example.env](backend/example.env).

Example variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
ACCESS_TOKEN_SECRET=your_access_token_secret
REFRESH_TOKEN_SECRET=your_refresh_token_secret
CLIENT_URL=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

> Ensure the `CLIENT_URL` matches your frontend origin so cookies and CORS behave correctly.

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

The app will be available at:

- Frontend: http://localhost:5173
- Backend: http://localhost:3000

## Seed Demo Data

To populate the database with sample content:

```bash
cd backend
npm run seed
```

## Available Scripts

### Backend
- `npm run dev` — start the server with nodemon
- `npm run seed` — seed initial demo data

### Frontend
- `npm run dev` — start the Vite development server
- `npm run build` — create a production build
- `npm run lint` — run ESLint checks
- `npm run preview` — preview the production build locally

## Development Approach

This project reflects a strong development workflow mindset:

- modular components for reusable UI logic
- organized route and feature-based structure
- maintainable backend feature folders
- environment-based configuration for flexibility across development and deployment

## Future Scope

Potential enhancements include:

- payment integration for bookings
- real-time chat or booking notifications
- advanced search and filtering
- analytics dashboards for hosts and admins
- deployment to cloud platforms with CI/CD automation

## Contributing

Contributions are welcome. If you want to improve the project:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Open a pull request

## Notes

- The backend currently runs on port 3000 by default.
- The frontend runs on port 5173 in development.
- For production deployment, secure your environment variables and review your CORS and auth settings carefully.

## License

This project currently does not include a license file. Add one if you plan to distribute or share it publicly.
