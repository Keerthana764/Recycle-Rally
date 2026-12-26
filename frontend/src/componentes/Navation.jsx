import { useContext, useState } from "react";
import "./nav.css";
import { useNavigate } from "react-router-dom";
import DataContext from "../dataContext/DataContext";
import { CgProfile } from "react-icons/cg";
function Nav() {
  const navigate = useNavigate();
  const { user, logout } = useContext(DataContext);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="nav">
      <div
        className="logo"
        onClick={() => {
          navigate("/");
        }}
      >
        <img src="/pixelcut-export.jpeg" alt="logo" />
        <p>RECYCLE RALLY</p>
      </div>
      <button
        type="button"
        className="nav-toggle"
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>
      <div className={`items ${menuOpen ? "open" : ""}`}>
        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>About Us</a>

        <a
          onClick={() => {
            setMenuOpen(false);
            navigate("/blog");
          }}
        >
          Blog
        </a>
        <a
          onClick={() => {
            setMenuOpen(false);
            navigate("/MapWithSearch");
          }}
        >
          Map
        </a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        {user ? (
          <>
            <div className="profile">
              <CgProfile
                onClick={() => {
                  setMenuOpen(false);
                  navigate("/profile");
                }}
              />
            </div>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                logout();
                navigate("/");
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                navigate("/login");
              }}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                navigate("/sign");
              }}
            >
              Signup
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Nav;
