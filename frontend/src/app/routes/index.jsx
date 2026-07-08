import { authRoutes } from "./authRoutes.jsx";
import { listingRoutes } from "./listingRoutes.jsx";
import { profileRoutes } from "./profileRoutes.jsx";
import { reviewRoutes } from "./reviewRoutes.jsx";
import { landingRoutes } from "./landingRoutes.jsx";

export const routes = [
  ...landingRoutes,
  ...authRoutes,
  ...profileRoutes,
  ...listingRoutes,
  ...reviewRoutes,
  {
    path: "*",
    element: <div>404</div>,
  },
];