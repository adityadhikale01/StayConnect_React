import Profilepage from "../../pages/ProfilePage/Profilepage.jsx";
import { ProfiledataLoader } from "../../loaders/ProfiledataLoader.jsx";

export const profileRoutes = [
  {
    path: "profile",
    element: <Profilepage />,
    loader: ProfiledataLoader,
  },
];