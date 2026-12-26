import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { SiTicktick } from "react-icons/si";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3000";
const NAME_RE = /^[\p{L}\s\-']{2,50}$/u;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[1-9]\d{6,14}$/;
const PASSWORD_RE = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,64}$/;

function Signup() {
  const navigate = useNavigate();
  const dilogref = useRef(null);
  const [signupError, setSignupError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onTouched",
    reValidateMode: "onChange",
  });

  document.title = "SIGNUP";

  const onSubmit = async (data) => {
    setSignupError("");
    const cleanedName = String(data.name || "").trim();
    const cleanedEmail = String(data.email || "").trim().toLowerCase();
    const cleanedPhone = String(data.mobial || "").replace(/[\s\-()]/g, "");

    try {
      const dbres = await fetch(`${API_BASE}/api/adduser`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: cleanedEmail,
          password: data.password,
          name: cleanedName,
          mobialNum: cleanedPhone,
          acceptedTerms: Boolean(data.terms),
        }),
      });
      const contentType = dbres.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        setSignupError(`Server error (${dbres.status}). Please check backend logs.`);
        return;
      }
      const jres = await dbres.json();
      if (jres.message === "addedd") {
        dilogref.current?.showModal();
      } else {
        setSignupError(jres.error || "Unable to create account");
      }
    } catch (error) {
      console.log(error);
      setSignupError("Unable to reach server. Please try again.");
    }
  };

  return (
    <div className="sigin">
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <img src="/pixelcut-export.jpeg" alt="logo" />
        <p>SIGNUP</p>

        <input
          type="text"
          minLength={2}
          maxLength={50}
          aria-invalid={errors.name ? "true" : "false"}
          aria-describedby={errors.name ? "signup-name-error" : undefined}
          {...register("name", {
            required: "Full name is required",
            validate: (v) =>
              NAME_RE.test(v.trim()) ||
              "Full name must be 2–50 chars (letters, spaces, hyphens, apostrophes)",
          })}
          placeholder="Full Name"
        />
        {errors.name && (
          <p id="signup-name-error" className="field-error" role="alert">
            {errors.name.message}
          </p>
        )}

        <input
          type="email"
          maxLength={254}
          aria-invalid={errors.email ? "true" : "false"}
          aria-describedby={errors.email ? "signup-email-error" : undefined}
          {...register("email", {
            required: "Email is required",
            maxLength: { value: 254, message: "Email must be under 254 characters" },
            validate: (v) =>
              EMAIL_RE.test(v.trim()) || "Please enter a valid email address",
          })}
          placeholder="Email Address"
        />
        {errors.email && (
          <p id="signup-email-error" className="field-error" role="alert">
            {errors.email.message}
          </p>
        )}

        <input
          type="tel"
          aria-invalid={errors.mobial ? "true" : "false"}
          aria-describedby={errors.mobial ? "signup-phone-error" : undefined}
          {...register("mobial", {
            validate: (v) => {
              const stripped = String(v || "").replace(/[\s\-()]/g, "");
              if (!stripped) return true; // Optional
              return (
                PHONE_RE.test(stripped) ||
                "Enter a valid 7–15 digit or E.164 phone number"
              );
            },
          })}
          placeholder="Phone (Optional, e.g. +91 98765 43210)"
        />
        {errors.mobial && (
          <p id="signup-phone-error" className="field-error" role="alert">
            {errors.mobial.message}
          </p>
        )}

        <div className="password-field">
          <input
            type={showPassword ? "text" : "password"}
            minLength={8}
            maxLength={64}
            aria-invalid={errors.password ? "true" : "false"}
            aria-describedby={errors.password ? "signup-password-error" : undefined}
            {...register("password", {
              required: "Password is required",
              validate: (v) =>
                PASSWORD_RE.test(v) ||
                "Password must be 8–64 chars with uppercase, lowercase, number, and symbol",
            })}
            placeholder="Password (8+ chars, Aa1!)"
          />
          <button
            type="button"
            className="password-toggle-btn"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
        {errors.password && (
          <p id="signup-password-error" className="field-error" role="alert">
            {errors.password.message}
          </p>
        )}

        <input
          type={showPassword ? "text" : "password"}
          minLength={8}
          maxLength={64}
          aria-invalid={errors.conpassword ? "true" : "false"}
          aria-describedby={errors.conpassword ? "signup-confirm-error" : undefined}
          {...register("conpassword", {
            required: "Please confirm your password",
            validate: (value) =>
              value === watch("password") || "Passwords do not match",
          })}
          placeholder="Confirm Password"
        />
        {errors.conpassword && (
          <p id="signup-confirm-error" className="field-error" role="alert">
            {errors.conpassword.message}
          </p>
        )}

        <label className="terms-check">
          <input
            type="checkbox"
            aria-invalid={errors.terms ? "true" : "false"}
            aria-describedby={errors.terms ? "signup-terms-error" : undefined}
            {...register("terms", {
              required: "You must accept the Terms & Privacy Policy",
            })}
          />
          <span>I agree to the Terms of Service &amp; Privacy Policy</span>
        </label>
        {errors.terms && (
          <p id="signup-terms-error" className="field-error" role="alert">
            {errors.terms.message}
          </p>
        )}

        {signupError && (
          <div className="alert-banner alert-error" role="alert">
            {signupError}
          </div>
        )}

        <div className="auth-links">
          <Link to={"/login"} className="link">
            Already have an account?
          </Link>
        </div>

        <input
          disabled={isSubmitting}
          type="submit"
          value={isSubmitting ? "Creating account..." : "Signup"}
        />
        <button
          type="button"
          className="auth-back-btn"
          onClick={() => navigate("/")}
        >
          Back to Home
        </button>
      </form>

      <dialog ref={dilogref} className="app-dialog">
        <div className="dialog-icon-circle">
          <SiTicktick />
        </div>
        <h3>Account Created</h3>
        <p>Your Recycle Rally account is ready. You can now log in.</p>
        <div className="dialog-actions">
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              dilogref.current?.close();
              navigate("/login");
            }}
          >
            Move to Login
          </button>
        </div>
      </dialog>
    </div>
  );
}

export default Signup;
