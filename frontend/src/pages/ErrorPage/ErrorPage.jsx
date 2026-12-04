import {
  isRouteErrorResponse,
  useRouteError,
  Link,
  useNavigate,
} from "react-router-dom";

import "./ErrorPage.css";
import Navbar from "../../components/Layout/Navbar/Navbar";
import Footer from "../../components/Layout/Footer/Footer";

export default function ErrorPage({ notFound = false }) {
  const error = useRouteError();
  const navigate = useNavigate();

  let code = notFound ? "404" : "Error";
  let title = notFound ? "Page Not Found" : "Something went wrong!";
  let message = notFound
    ? "The page or stay you are looking for doesn't exist or may have moved."
    : "An unexpected error occurred.";

  if (!notFound && isRouteErrorResponse(error)) {
    code = String(error.status);
    const serverMessage =
      typeof error.data === "string" ? error.data : error.data?.message;

    switch (error.status) {
      case 400:
        title = "Bad Request";
        message = serverMessage || "Invalid request.";
        break;
      case 401:
        title = "Unauthorized";
        message = serverMessage || "Please sign in first.";
        break;
      case 403:
        title = "Forbidden";
        message = serverMessage || "You don't have permission to view this page.";
        break;
      case 404:
        title = "Not Found";
        message = serverMessage || "The requested resource was not found.";
        break;
      case 500:
        title = "Server Error";
        message = serverMessage || "Something went wrong on the server.";
        break;
      default:
        title = `Error ${error.status}`;
        message = serverMessage || error.statusText || "Unexpected error.";
    }
  } else if (!notFound && error instanceof Error) {
    message = error.message;
  }

  return (
    <div className="error-page-shell">
      {!notFound && <Navbar />}
      <div className="error-page">
        <span className="error-code-pill">{code}</span>
        <h1>{title}</h1>
        <p>{message}</p>
        <div className="error-actions">
          <button
            type="button"
            className="error-back-btn"
            onClick={() => navigate(-1)}
          >
            Go Back
          </button>
          <Link to="/listings" className="error-explore-btn">
            Explore Stays
          </Link>
          <Link to="/" className="home-btn">
            Go Home
          </Link>
        </div>
      </div>
      {!notFound && <Footer />}
    </div>
  );
}
