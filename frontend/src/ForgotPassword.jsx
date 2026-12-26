import { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3000";

function ForgotPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  document.title = "Forgot Password";

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "send-otp", email }),
      });
      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        setError(`Server error (${res.status}). Please try again.`);
        return;
      }
      const data = await res.json();
      if (res.ok && data.ok) {
        setSuccess(data.message);
        setStep(2);
      } else {
        setError(data.error || "Unable to send OTP.");
      }
    } catch (err) {
      console.error(err);
      setError("Unable to reach server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!/^\d{6}$/.test(otp.trim())) {
      setError("OTP must be a valid 6-digit code.");
      return;
    }

    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,64}$/.test(newPassword)) {
      setError("Password must be 8–64 chars with uppercase, lowercase, number, and symbol.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "reset-password",
          email,
          otp,
          newPassword,
        }),
      });
      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        setError(`Server error (${res.status}). Please try again.`);
        return;
      }
      const data = await res.json();
      if (res.ok && data.ok) {
        setSuccess(data.message);
        setStep(3);
      } else {
        setError(data.error || "Unable to reset password.");
      }
    } catch (err) {
      console.error(err);
      setError("Unable to reach server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login">
      <form onSubmit={step === 1 ? handleSendOtp : handleResetPassword}>
        <img src="/pixelcut-export.jpeg" alt="logo" />
        <p>FORGOT PASSWORD</p>

        {step === 1 && (
          <>
            <input
              type="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="submit"
              disabled={loading}
              value={loading ? "Sending OTP..." : "Send OTP"}
            />
          </>
        )}

        {step === 2 && (
          <>
            <input
              type="email"
              value={email}
              disabled
              style={{ opacity: 0.75 }}
            />
            <input
              type="text"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Confirm New Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            <input
              type="submit"
              disabled={loading}
              value={loading ? "Resetting..." : "Reset Password"}
            />
            <button
              type="button"
              className="auth-back-btn"
              disabled={loading}
              onClick={handleSendOtp}
            >
              Resend OTP
            </button>
          </>
        )}

        {error && (
          <div className="alert-banner alert-error" role="alert">
            {error}
          </div>
        )}
        {success && (
          <div className="alert-banner alert-success" role="status">
            {success}
          </div>
        )}

        <button
          type="button"
          className="auth-back-btn"
          onClick={() => navigate("/login")}
        >
          Back to Login
        </button>
        <button
          type="button"
          className="auth-back-btn"
          onClick={() => navigate("/")}
        >
          Back to Home
        </button>
      </form>
    </div>
  );
}

export default ForgotPassword;
