import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios.js";
import AuthShell from "../components/AuthShell.jsx";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null); // null | "sending" | "sent" | "error"
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      await api.post("/auth/forgot-password", { email });
      setStatus("sent");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
      setStatus("error");
    }
  };

  return (
    <AuthShell
      title="Reset Password"
      subtitle="Enter your email to request a reset blueprint link"
      footer={
        <Link to="/login" className="text-primary hover:underline">
          Back to login
        </Link>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {status === "sent" ? (
          <div className="text-emerald-400 text-xs font-semibold bg-emerald-500/10 p-4 rounded-xl border border-emerald-500/10 leading-relaxed">
            If that email is registered, a reset link has been sent. Check your inbox and spam folders.
          </div>
        ) : (
          <>
            {error && (
              <div className="text-red-400 text-xs font-semibold bg-red-500/10 p-3 rounded-xl border border-red-500/10">
                {error}
              </div>
            )}
            <div>
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field w-full"
                required
              />
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="btn-primary w-full py-3"
            >
              {status === "sending" ? "Sending..." : "Send Reset Link"}
            </button>
          </>
        )}
      </form>
    </AuthShell>
  );
};

export default ForgotPassword;
