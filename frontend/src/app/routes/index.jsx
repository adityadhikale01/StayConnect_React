import { authRoutes } from "./authRoutes.jsx";
import { listingRoutes } from "./listingRoutes.jsx";
import { profileRoutes } from "./profileRoutes.jsx";
import { reviewRoutes } from "./reviewRoutes.jsx";
import { landingRoutes } from "./landingRoutes.jsx";
import { adminRoute } from "./adminRoute.jsx";
import ErrorPage from "../../pages/ErrorPage/ErrorPage.jsx";
import InfoPage from "../../pages/InfoPage/InfoPage.jsx";

export const routes = [
  ...landingRoutes,
  ...authRoutes,
  ...profileRoutes,
  ...listingRoutes,
  ...reviewRoutes,
  adminRoute,
  { path: "about", element: <InfoPage topic="about" /> },
  { path: "contact", element: <InfoPage topic="contact" /> },
  { path: "privacy", element: <InfoPage topic="privacy" /> },
  {
    path: "*",
    element: <ErrorPage notFound />,
  },
];
