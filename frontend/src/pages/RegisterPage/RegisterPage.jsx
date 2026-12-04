import { useState } from "react";
import {
  Form,
  Link,
  useNavigation,
  useActionData,
  useSearchParams,
} from "react-router-dom";
import { User, Mail, Lock, Eye, EyeOff, ArrowRight, Sparkles } from "lucide-react";

import "../LoginPage/Loginpage.css";
import "./RegisterPage.css";
import ErrorBlock from "../../components/errorBlock/ErrorBlock.jsx";

export default function RegisterPage() {
  const navigation = useNavigation();
  const actionData = useActionData();
  const [searchParams] = useSearchParams();
  const [showPassword, setShowPassword] = useState(false);

  const redirectTo = searchParams.get("redirect");
  const loginHref = redirectTo
    ? `/login?redirect=${encodeURIComponent(redirectTo)}`
    : "/login";

  return (
    <div className="auth-container register-bg">
      <div className="auth-overlay register-overlay" />

      <div className="auth-shell">
        <div className="auth-showcase">
          <span className="auth-pill">
            <Sparkles size={15} />
            Join StayConnect Today
          </span>
          <h1>Start Your Next Adventure</h1>
          <p>
            Create a free account to book extraordinary properties, share honest
            reviews, or list your own home to travelers worldwide.
          </p>
          <div className="auth-highlights">
            <div>
              <strong>For Travelers</strong>
              <span>Save favorites & book unforgettable stays</span>
            </div>
            <div>
              <strong>For Hosts</strong>
              <span>Publish listings & manage reservations easily</span>
            </div>
          </div>
        </div>

        <div className="auth-card">
          <div className="auth-card-header">
            <div className="auth-brand-badge register-badge">S</div>
            <h2>Create Account</h2>
            <p>Join our travel & hosting community</p>
          </div>

          <ErrorBlock
            errors={actionData?.errors}
            messageToShow={actionData?.message}
          />

          <Form method="post" className="auth-form">
            <div className="auth-form-group">
              <label htmlFor="register-name">Full Name</label>
              <div className="auth-input-wrap">
                <User size={18} className="auth-input-icon" />
                <input
                  id="register-name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                />
              </div>
            </div>

            <div className="auth-form-group">
              <label htmlFor="register-email">Email Address</label>
              <div className="auth-input-wrap">
                <Mail size={18} className="auth-input-icon" />
                <input
                  id="register-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="auth-form-group">
              <label htmlFor="register-password">Password</label>
              <div className="auth-input-wrap">
                <Lock size={18} className="auth-input-icon" />
                <input
                  id="register-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a strong password"
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              <span className="auth-hint">
                At least 8 characters with uppercase, lowercase, number, and symbol (@$!%*?&)
              </span>
            </div>

            <button
              className="auth-submit-btn"
              type="submit"
              disabled={navigation.state === "submitting"}
            >
              <span>
                {navigation.state === "submitting"
                  ? "Creating Account..."
                  : "Create Account"}
              </span>
              <ArrowRight size={18} />
            </button>
          </Form>

          <p className="auth-switch-link">
            Already have an account? <Link to={loginHref}>Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
