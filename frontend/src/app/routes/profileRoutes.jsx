import Profilepage from "../../pages/ProfilePage/Profilepage.jsx";
import { ProfiledataLoader } from "../../loaders/ProfiledataLoader.jsx";
import { cancelBookingAction } from "../../actions/cancelBookingAction.jsx";
import ProtectedRoute from "../../auth/ProtectedRoute.jsx";

export const profileRoutes = [
  {
    path: "profile",
    element: (
      <ProtectedRoute>
        <Profilepage />
      </ProtectedRoute>
    ),
    loader: ProfiledataLoader,
  },
  {
    path: "bookings/:bookingId/cancel",
    action: cancelBookingAction,
  },
];
