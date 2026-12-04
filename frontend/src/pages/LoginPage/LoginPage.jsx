import { useEffect, useState } from "react";
import {
  Form,
  Link,
  useNavigation,
  useNavigate,
  useActionData,
  useSearchParams,
} from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

import "./Loginpage.css";
import { useAuth } from "../../auth/useAuth.jsx";
import ErrorBlock from "../../components/errorBlock/ErrorBlock.jsx";

export default function LoginPage() {
  const navigation = useNavigation();
  const actionData = useActionData();
  const navigate = useNavigate();
  const { login } = useAuth();
  const [searchParams] = useSearchParams();
  const [showPassword, setShowPassword] = useState(false);

  const from = searchParams.get("redirect") || "/";
  const justRegistered = searchParams.get("registered") === "true";

  useEffect(() => {
    if (!actionData?.success) return;

    login(actionData.user, actionData.accessToken);
    navigate(from, { replace: true });
  }, [actionData, from, login, navigate]);

  const registerHref =
    from && from !== "/"
      ? `/register?redirect=${encodeURIComponent(from)}`
      : "/register";

  return (
    <div className="auth-container login-bg">
      <div className="auth-overlay" />

      <div className="auth-shell">
        <div className="auth-showcase">
          <span className="auth-pill">
            <Sparkles size={15} />
            Curated Stays Across India
          </span>
          <h1>Welcome Back to StayConnect</h1>
          <p>
            Pick up right where you left off—manage your upcoming trips, save
            dream villas, and book verified stays in seconds.
          </p>
          <div className="auth-highlights">
            <div>
              <strong>Verified Hosts</strong>
              <span>Trusted properties with real guest reviews</span>
            </div>
            <div>
              <strong>Instant Booking</strong>
              <span>Live date availability & transparent pricing</span>
            </div>
          </div>
        </div>

        <div className="auth-card">
          <div className="auth-card-header">
            <div className="auth-brand-badge">S</div>
            <h2>Sign In</h2>
            <p>Enter your credentials to access your account</p>
          </div>

          {justRegistered && !actionData?.message && (
            <div className="auth-success-banner">
              <CheckCircle2 size={18} />
              <span>Account created successfully! Please sign in to continue.</span>
            </div>
          )}

          <ErrorBlock
            errors={actionData?.errors}
            messageToShow={actionData?.success ? "" : actionData?.message}
          />

          <Form method="post" className="auth-form">
            <div className="auth-form-group">
              <label htmlFor="login-email">Email Address</label>
              <div className="auth-input-wrap">
                <Mail size={18} className="auth-input-icon" />
                <input
                  id="login-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="auth-form-group">
              <label htmlFor="login-password">Password</label>
              <div className="auth-input-wrap">
                <Lock size={18} className="auth-input-icon" />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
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
            </div>

            <button
              className="auth-submit-btn"
              type="submit"
              disabled={navigation.state === "submitting"}
            >
              <span>
                {navigation.state === "submitting" ? "Signing in..." : "Sign In"}
              </span>
              <ArrowRight size={18} />
            </button>
          </Form>

          <p className="auth-switch-link">
            Don't have an account? <Link to={registerHref}>Create Account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
