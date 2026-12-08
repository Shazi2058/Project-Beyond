import React, { useState } from "react";
import type { AppUser, AuthMode } from "../model/types";

export interface AccountPanelProps {
  user: AppUser | null;
  mode: AuthMode;
  status: "loading" | "ready";
  busy: boolean;
  error: string | null;
  onSignIn: (email: string, password: string) => void;
  onSignUp: (email: string, password: string, name: string) => void;
  onGoogle: () => void;
  onSignOut: () => void;
}

export function AccountPanel({
  user,
  mode,
  status,
  busy,
  error,
  onSignIn,
  onSignUp,
  onGoogle,
  onSignOut,
}: AccountPanelProps) {
  const [registering, setRegistering] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (mode === "local") {
    return (
      <div className="detail-panel" aria-label="Account">
        <h2>Account</h2>
        <p className="muted-text">
          Offline mode: your saved items stay in this browser. Add Firebase keys
          (see .env.example) to enable sign-in.
        </p>
      </div>
    );
  }

  if (status === "loading") {
    return (
      <div className="detail-panel" aria-label="Account">
        <h2>Account</h2>
        <p className="muted-text" role="status">
          Checking your sign-in...
        </p>
      </div>
    );
  }

  if (user) {
    return (
      <div className="detail-panel" aria-label="Account">
        <h2>Account</h2>
        <div className="preference-row">
          <div>
            <strong>{user.displayName}</strong>
            {user.email && <p className="muted-text">{user.email}</p>}
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            disabled={busy}
            onClick={onSignOut}
          >
            Sign out
          </button>
        </div>
      </div>
    );
  }

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (registering) onSignUp(email, password, name);
    else onSignIn(email, password);
  };

  return (
    <div className="detail-panel" aria-label="Account">
      <h2>{registering ? "Create an account" : "Sign in"}</h2>
      <p className="muted-text">Sign in to keep My Universe on every device.</p>
      <form className="account-form" onSubmit={submit}>
        {registering && (
          <>
            <label htmlFor="account-name" className="sr-only">
              Name
            </label>
            <input
              id="account-name"
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </>
        )}
        <label htmlFor="account-email" className="sr-only">
          Email
        </label>
        <input
          id="account-email"
          type="email"
          required
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <label htmlFor="account-password" className="sr-only">
          Password
        </label>
        <input
          id="account-password"
          type="password"
          required
          minLength={6}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <div className="account-actions">
          <button type="submit" className="btn btn-primary" disabled={busy}>
            {registering ? "Register" : "Sign in"}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            disabled={busy}
            onClick={onGoogle}
          >
            Continue with Google
          </button>
          <button
            type="button"
            className="btn btn-link"
            onClick={() => setRegistering(!registering)}
          >
            {registering ? "I already have an account" : "Create an account"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AccountPanel;
