"use client";

import { useState, useEffect, ReactNode } from "react";

interface AdminAuthProps {
  children: ReactNode;
}

export function AdminAuth({ children }: AdminAuthProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    setIsMounted(true);
    if (sessionStorage.getItem("admin_auth") === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const expectedUsername = process.env.NEXT_PUBLIC_ADMIN_USERNAME || "Admin";
    const expectedPassword =
      process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "Admin252";

    if (username === expectedUsername && password === expectedPassword) {
      setIsAuthenticated(true);
      sessionStorage.setItem("admin_auth", "true");
    } else {
      setAuthError("Invalid credentials");
    }
  };

  if (!isMounted) return null;

  if (!isAuthenticated) {
    return (
      <div
        className="container"
        style={{ maxWidth: "400px", marginTop: "100px" }}
      >
        <h1 className="title">Admin Login</h1>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-label">Username</label>
            <input
              type="text"
              className="form-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {authError && (
            <div
              className="alert alert--error"
              style={{ marginBottom: "20px", marginTop: "10px" }}
            >
              {authError}
            </div>
          )}
          <button
            type="submit"
            className="btn-submit"
            style={{ marginTop: "10px" }}
          >
            Sign In
          </button>
        </form>
      </div>
    );
  }

  return <>{children}</>;
}
