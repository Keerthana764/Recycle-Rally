import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import DataContext from "./dataContext/DataContext";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3000";

function Login() {
  const { setUser, setToken, setUserID, setUserEmail, setuserName, setUserMobile } =
    useContext(DataContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [loginError, setLoginError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();
  document.title = "LOGIN";

  const onSubmit = async (data) => {
    setLoginError("");
    try {
      const dbres = await fetch(`${API_BASE}/api/user`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: data.email,
          password: data.password,
        }),
      });
      const contentType = dbres.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        setLoginError(`Server error (${dbres.status}). Please check backend logs.`);
        return;
      }
      const jres = await dbres.json();
      if (jres.request === true) {
        setUser(true);
        setToken(jres.token || "");
        setUserID(jres.userId);
        setUserEmail(jres.email);
        setuserName(jres.name);
        setUserMobile(jres.mobialNum || "");
        const redirectTo = location.state?.from?.pathname || "/";
        navigate(redirectTo, { replace: true });
      } else {
        setLoginError(jres.message || "Invalid email or password");
      }
    } catch (error) {
      console.log(error);
      setLoginError("Unable to reach server. Please try again.");
    }
  };

  return (
    <div className="login">
      <form onSubmit={handleSubmit(onSubmit)}>
        <img src="/pixelcut-export.jpeg" alt="logo" />

        <p>LOGIN</p>
        <label htmlFor=""></label>
        <input
          type="email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
              message: "Enter a valid email address",
            },
          })}
          placeholder="Email"
        />
        {errors.email && (
          <p className="field-error" role="alert">
            {errors.email.message}
          </p>
        )}
        <div className="password-field">
          <input
            type={showPassword ? "text" : "password"}
            {...register("password", { required: "Password is required" })}
            placeholder="Password"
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
          <p className="field-error" role="alert">
            {errors.password.message}
          </p>
        )}
        {loginError && (
          <div className="alert-banner alert-error" role="alert">
            {loginError}
          </div>
        )}
        <div className="auth-links">
          <Link to={"/sign"} className="link">
            Create account
          </Link>
          <Link to={"/forgot-password"} className="link">
            Forgot password
          </Link>
        </div>
        <input
          disabled={isSubmitting}
          type="submit"
          value={isSubmitting ? "Loading.." : "Login"}
        />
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

export default Login;
