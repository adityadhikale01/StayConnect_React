import { Form, Link, useNavigation ,useNavigate,useActionData} from "react-router-dom";
import "./Loginpage.css";

import { useEffect } from "react";
import { useAuth } from "../../auth/useAuth.jsx";

export default function LoginPage() {
  const navigation = useNavigation();
  const actionData = useActionData();
  const navigate = useNavigate();
  const { login } = useAuth();
  console.log("actionData:", actionData);

  useEffect(() => {
  if (actionData?.success) {
    login(actionData.user, actionData.accessToken);
    navigate("/");
  }
  }, [actionData, login, navigate]);

/*
useEffect(() => {
  console.log("1. Effect started");
  console.log("2. actionData:", actionData);

  if (actionData?.success) {
    console.log("3. Success is true");

    console.log("4. About to call login");
    login(actionData.user, actionData.accessToken);
    navigate("/");
  }
}, [actionData, login, navigate]);
*/

  return (
    <div className="login-container">
              {actionData?.message && (   // Display the message if it exists
                <p className="error-message">{actionData.message}</p>
              )}
              {actionData?.message && (
                navigation.state === "submitting" && (
                <p className="error-message">Logging in...</p>    
              ))}
            
      <div className="login-card">
        <h1>Welcome Back</h1>
        <p>Login to continue</p>

        <Form method="post" className="login-form">
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            disabled={navigation.state === "submitting"}
          >
            {navigation.state === "submitting"
              ? "Logging in..."
              : "Login"}
          </button>
        </Form>

        <p className="register-link">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}