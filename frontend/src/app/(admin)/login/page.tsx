"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { getUserFromToken } from "@/lib/auth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleLogin() {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      setLoading(true);
      const res = await apiFetch("/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Login failed");
        return;
      }

      const token = data.access_token;

      // Store token
      localStorage.setItem("token", token);

      // Decode token to get user role
      const user = getUserFromToken(token);

      if (!user) {
        alert("Invalid token");
        return;
      }

      // Route based on role
      if (user.role === "SUPER_ADMIN") {
        router.push("/super-admin/dashboard");
      } else if (user.role === "RESTAURANT_ADMIN") {
        // Fetch restaurants owned by this admin
        const res2 = await apiFetch("/restaurants/mine");
        const restaurants = await res2.json();

        if (!restaurants || restaurants.length === 0) {
          alert("No restaurants assigned to this admin.");
          localStorage.removeItem("token");
          return;
        }

        // If only one restaurant, auto-select and go to dashboard
        if (restaurants.length === 1) {
          const restaurantId = restaurants[0].id;
          localStorage.setItem("restaurantId", restaurantId);
          router.push("/restaurant/dashboard");
        } else {
          // Multiple restaurants - let user choose
          router.push("/select-restaurant");
        }
      } else {
        alert("Invalid user role");
        localStorage.removeItem("token");
      }
    } catch (err) {
      console.error("Login error:", err);
      alert("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleKeyPress(e: React.KeyboardEvent) {
    if (e.key === "Enter") {
      handleLogin();
    }
  }

  return (
    <main className="login-page">
      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <div className="logo">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <h1>Admin Login</h1>
            <p>Sign in to access your dashboard</p>
          </div>

          <div className="login-form">
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                placeholder="admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={loading}
              />
            </div>

            <button
              onClick={handleLogin}
              disabled={loading}
              className="login-button"
            >
              {loading ? (
                <>
                  <span className="spinner" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .login-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, var(--primary-500) 0%, var(--primary-700) 100%);
          padding: 2rem;
        }

        .login-container {
          width: 100%;
          max-width: 440px;
        }

        .login-card {
          background: var(--surface);
          border-radius: var(--radius-2xl);
          box-shadow: var(--shadow-2xl);
          overflow: hidden;
          animation: slideUp 0.4s ease-out;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .login-header {
          padding: 3rem 2rem 2rem;
          text-align: center;
          background: linear-gradient(135deg, var(--primary-50) 0%, var(--primary-100) 100%);
        }

        [data-theme="dark"] .login-header {
          background: linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(139, 92, 246, 0.2) 100%);
        }

        .logo {
          width: 80px;
          height: 80px;
          margin: 0 auto 1.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-2xl);
          background: var(--gradient-primary);
          color: white;
          box-shadow: var(--shadow-lg);
        }

        .login-header h1 {
          font-size: 2rem;
          font-weight: 700;
          color: var(--foreground);
          margin: 0 0 0.5rem;
        }

        .login-header p {
          font-size: 1rem;
          color: var(--foreground-secondary);
          margin: 0;
        }

        .login-form {
          padding: 2rem;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-group label {
          display: block;
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--foreground);
          margin-bottom: 0.5rem;
        }

        .form-group input {
          width: 100%;
          padding: 0.875rem 1rem;
          border: 2px solid var(--border);
          border-radius: var(--radius-lg);
          font-size: 1rem;
          color: var(--foreground);
          background: var(--surface);
          transition: all 0.3s ease;
        }

        .form-group input:focus {
          outline: none;
          border-color: var(--primary-500);
          box-shadow: 0 0 0 3px var(--primary-100);
        }

        [data-theme="dark"] .form-group input:focus {
          box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.2);
        }

        .form-group input:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .login-button {
          width: 100%;
          padding: 1rem;
          border: none;
          border-radius: var(--radius-lg);
          background: var(--gradient-primary);
          color: white;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          box-shadow: var(--shadow-md);
        }

        .login-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
        }

        .login-button:active:not(:disabled) {
          transform: translateY(0);
        }

        .login-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        @media (max-width: 640px) {
          .login-page {
            padding: 1rem;
          }

          .login-header {
            padding: 2rem 1.5rem 1.5rem;
          }

          .login-header h1 {
            font-size: 1.5rem;
          }

          .login-form {
            padding: 1.5rem;
          }
        }
      `}</style>
    </main>
  );
}
