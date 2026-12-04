import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar/Navbar.jsx";
import Footer from "./Footer/Footer.jsx";
import "./Layout.css";

function Layout() {
  const location = useLocation();
  const isFlushRoute =
    location.pathname === "/" ||
    location.pathname === "/login" ||
    location.pathname === "/register";

  return (
    <div className="layout-container">
      <Navbar />
      <main
        className={`main-content ${
          isFlushRoute ? "main-content--flush" : "main-content--padded"
        }`}
      >
        <Outlet />
      </main>
      <Footer flushTop={location.pathname === "/login" || location.pathname === "/register"} />
    </div>
  );
}

export default Layout;
