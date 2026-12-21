import { useState, type FormEvent } from "react";
import { LogoMark } from "../components/Icons";

export interface SignInViewProps {
  busy: boolean;
  error: string | null;
  localMode: boolean;
  onSignIn: (email: string, password: string) => void;
  onSignUp: (email: string, password: string, name: string) => void;
  onGoogle: () => void;
  onClearError: () => void;
}

// Password rule: at least 8 characters and at least one uppercase letter. Returns a message, or null when valid.
export function validatePassword(password: string): string | null {
  if (password.length < 8) return "Use at least 8 characters.";
  if (!/[A-Z]/.test(password)) return "Include at least one uppercase letter.";
  return null;
}

export function SignInView({
  busy,
  error,
  localMode,
  onSignIn,
  onSignUp,
  onGoogle,
  onClearError,
}: SignInViewProps) {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState(false);

  const passwordProblem = validatePassword(password);
  const emailProblem = /^\S+@\S+\.\S+$/.test(email.trim())
    ? null
    : "Enter a valid email address.";

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setTouched(true);
    if (emailProblem || passwordProblem) return;
    if (mode === "signin") onSignIn(email.trim(), password);
    else onSignUp(email.trim(), password, name.trim());
  };

  const switchMode = (next: "signin" | "signup") => {
    setMode(next);
    setTouched(false);
    onClearError();
  };

  return (
    <section className="page page-narrow auth-view" aria-label="Sign in">
      <div className="auth-card">
        <div className="auth-head">
          <LogoMark />
          <div>
            <h1>{mode === "signin" ? "Sign in" : "Create account"}</h1>
            <p>Keep your saved discoveries and progress on every device.</p>
          </div>
        </div>

        {localMode && (
          <div className="info-banner">
            <p>
              Sign-in isn't configured on this copy of the site (no Firebase
              keys in .env), so you're in local mode.
            </p>
          </div>
        )}

        <button
          type="button"
          className="btn btn-secondary btn-lg auth-google"
          onClick={onGoogle}
          disabled={busy}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path
              fill="#EA4335"
              d="M12 10.2v3.9h5.5c-.2 1.3-1.6 3.8-5.5 3.8-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.3 14.6 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12s4.3 9.6 9.6 9.6c5.5 0 9.2-3.9 9.2-9.4 0-.6-.1-1.1-.2-1.6H12z"
            />
          </svg>
          Continue with Google
        </button>

        <div className="auth-divider">
          <span>or use your email</span>
        </div>

        <form className="auth-form" onSubmit={submit} noValidate>
          {mode === "signup" && (
            <label>
              Name (optional)
              <input
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
          )}
          <label>
            Email
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={touched && !!emailProblem}
            />
            {touched && emailProblem && (
              <span className="field-error">{emailProblem}</span>
            )}
          </label>
          <label>
            Password
            <input
              type="password"
              autoComplete={
                mode === "signin" ? "current-password" : "new-password"
              }
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-invalid={touched && !!passwordProblem}
            />
            <ul className="password-rules">
              <li className={password.length >= 8 ? "ok" : ""}>
                At least 8 characters
              </li>
              <li className={/[A-Z]/.test(password) ? "ok" : ""}>
                At least one uppercase letter
              </li>
            </ul>
          </label>
          {error && (
            <p className="field-error" role="alert">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="btn btn-primary btn-lg"
            disabled={busy}
          >
            {busy
              ? "Please wait..."
              : mode === "signin"
                ? "Sign in"
                : "Create account"}
          </button>
        </form>

        <p className="auth-switch">
          {mode === "signin" ? "New to BEYOND?" : "Already have an account?"}{" "}
          <button
            type="button"
            className="btn-link"
            onClick={() => switchMode(mode === "signin" ? "signup" : "signin")}
          >
            {mode === "signin" ? "Create an account" : "Sign in"}
          </button>
        </p>
      </div>
    </section>
  );
}

export default SignInView;
