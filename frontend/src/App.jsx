import { RouterProvider } from "react-router-dom";
import router from "./app/router.jsx";
import { AuthProvider } from "./auth/authContext.jsx";
import { Analytics } from "@vercel/analytics/react";

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
      <Analytics />
    </AuthProvider>
  );
}

export default App;