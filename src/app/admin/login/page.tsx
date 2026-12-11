"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Access denied.");
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Invalid email or password.";
      setError(msg);
      setLoading(false);
    }
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        background:
          "radial-gradient(circle at 50% 20%, rgba(139, 16, 37, 0.25) 0%, #0A0A0C 70%)",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "440px",
          background: "var(--color-bg-card)",
          border: "1px solid var(--color-border-dark)",
          borderRadius: "var(--radius-lg)",
          padding: "42px 34px",
          boxShadow: "var(--shadow-luxury)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "50%",
              background: "rgba(212, 175, 55, 0.12)",
              border: "1px solid var(--color-gold)",
              color: "var(--color-gold-light)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 14px",
            }}
          >
            <Lock size={22} />
          </div>
          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "1.8rem", marginBottom: "6px" }}>
            Admin Portal
          </h1>
          <p style={{ fontSize: "0.86rem", color: "var(--color-text-muted)" }}>
            Authorized administrators only · Tanya Harris
          </p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-label" htmlFor="admin-email">
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              className="form-control"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@tanyaharris.com"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="admin-password">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              className="form-control"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div className="form-feedback error" style={{ display: "block", marginBottom: "16px" }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            className="btn btn-gold"
            style={{ width: "100%", textAlign: "center" }}
            disabled={loading}
          >
            {loading ? "Verifying..." : "Sign In to Dashboard →"}
          </button>
        </form>

        <div style={{ textAlign: "center", marginTop: "22px" }}>
          <Link href="/" style={{ fontSize: "0.84rem", color: "var(--color-text-muted)", textDecoration: "underline" }}>
            ← Return to Public Website
          </Link>
        </div>
      </div>
    </main>
  );
}
