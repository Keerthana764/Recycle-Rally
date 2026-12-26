import { useContext, useEffect, useState } from "react";
import "./buy.css";
import { CgProfile } from "react-icons/cg";
import { CiLocationOn } from "react-icons/ci";
import { GiWeight } from "react-icons/gi";
import { SiTicktick } from "react-icons/si";
import { useNavigate } from "react-router-dom";
import DataContext from "../dataContext/DataContext";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3000";

function Buy() {
  const { user, token, userID, userName, userEmail, userMobile } =
    useContext(DataContext);

  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPost, setSelectedPost] = useState(null);
  const [sendingMail, setSendingMail] = useState(false);
  const [mailStatus, setMailStatus] = useState(null);
  const [pageNotification, setPageNotification] = useState("");

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      setFetchError("");
      try {
        const postes = await fetch(`${API_BASE}/api/posts`);
        if (!postes.ok) {
          throw new Error(`HTTP ${postes.status}`);
        }
        const jsonpost = await postes.json();
        setItems(Array.isArray(jsonpost?.dbresponse) ? jsonpost.dbresponse : []);
      } catch (error) {
        console.error("Error fetching posts:", error);
        setFetchError(
          "Unable to load materials. Please ensure the backend is running."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const openSellerModal = (post) => {
    setSelectedPost(post);
    setMailStatus(null);
  };

  const closeSellerModal = () => {
    setSelectedPost(null);
    setMailStatus(null);
  };

  const handleSendMail = async () => {
    if (!selectedPost) return;
    const sellerEmail = selectedPost.sellerEmail || selectedPost.email;
    if (!sellerEmail) {
      setMailStatus({
        ok: false,
        message: "Seller email is not available for this listing.",
      });
      return;
    }

    setSendingMail(true);
    setMailStatus(null);
    try {
      const reqmsg = await fetch(`${API_BASE}/api/sendqurey`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          buyerId: userID,
          sellerId: userID,
          email: sellerEmail,
          type: selectedPost.type,
          quantity: selectedPost.quantity,
          location: selectedPost.location,
        }),
      });
      const jsondata = await reqmsg.json();
      if (jsondata?.mailrespnse === true) {
        const msg =
          jsondata.message ||
          `Mail notification sent successfully to ${sellerEmail}!`;
        setMailStatus({ ok: true, message: msg });
        setPageNotification(msg);
      } else {
        setMailStatus({
          ok: false,
          message: jsondata?.error || "Failed to send mail notification.",
        });
      }
    } catch (error) {
      console.error("Error sending buy query:", error);
      setMailStatus({
        ok: false,
        message: "Unable to connect to the mail service.",
      });
    } finally {
      setSendingMail(false);
    }
  };

  const query = searchTerm.trim().toLowerCase();
  const filteredItems = query
    ? items.filter((val) =>
        [val.type, val.description, val.location, val.quantity]
          .filter(Boolean)
          .some((field) => String(field).toLowerCase().includes(query))
      )
    : items;

  return (
    <div className="buy-home">
      <div className="nav-sell ">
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
          <div className="items">
            <a onClick={() => navigate("/")}>Home</a>
            <a onClick={() => navigate("/sell")}>Sell</a>
            <a onClick={() => navigate("/blog")}>Blog</a>
            <a onClick={() => navigate("/MapWithSearch")}>Map</a>

            {user ? (
              <div className="profile">
                <CgProfile
                  onClick={() => {
                    navigate("/profile");
                  }}
                />
              </div>
            ) : (
              <>
                <button
                  onClick={() => {
                    navigate("/login");
                  }}
                >
                  Login
                </button>
                <button
                  onClick={() => {
                    navigate("/sign");
                  }}
                >
                  Signup
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {pageNotification && (
        <div className="buy-toast" role="status">
          <SiTicktick />
          <span>{pageNotification}</span>
          <button
            type="button"
            className="buy-toast-close"
            onClick={() => setPageNotification("")}
          >
            ✕
          </button>
        </div>
      )}

      <div className="buy-main">
        <input
          type="text"
          placeholder="Search materials, location, quantity..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {searchTerm && (
          <button
            type="button"
            className="buy-clear-btn"
            onClick={() => setSearchTerm("")}
          >
            Clear
          </button>
        )}
      </div>

      <div className="buy-cards">
        {loading ? (
          <div className="buy-empty"><p>Loading materials...</p></div>
        ) : fetchError ? (
          <div className="buy-empty">
            <p>{fetchError}</p>
            <button type="button" className="btn-secondary" onClick={() => navigate("/")}>
              Back to Home
            </button>
          </div>
        ) : filteredItems.length > 0 ? (
          filteredItems.map((val) => (
            <div className="card" key={val._id}>
              <div className="one">
                <img src={val.imageUrl} alt={val.type || "productimg"} />
              </div>
              <div className="two">
                <h3>
                  {val.type}
                  {val.status === "sold" && (
                    <span className="status-badge sold" style={{ marginLeft: "8px", fontSize: "0.75rem", padding: "3px 8px", borderRadius: "999px", background: "#fee2e2", color: "#991b1b" }}>
                      SOLD
                    </span>
                  )}
                </h3>
                <p className="card-p">{val.description}</p>
                <p>
                  <span>
                    <GiWeight />
                  </span>
                  {val.quantity}
                </p>
                <p>
                  <span>
                    <CiLocationOn />
                  </span>
                  {val.location}
                </p>
                <input
                  type="button"
                  value={val.status === "sold" ? "SOLD" : "BUY"}
                  disabled={val.status === "sold"}
                  style={val.status === "sold" ? { opacity: 0.55, cursor: "not-allowed" } : undefined}
                  onClick={() => openSellerModal(val)}
                />
              </div>
            </div>
          ))
        ) : (
          <div className="buy-empty">
            <p>No materials found matching your search.</p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
              {searchTerm && (
                <button type="button" className="btn-secondary" onClick={() => setSearchTerm("")}>
                  Reset Search
                </button>
              )}
              <button type="button" className="btn-primary" onClick={() => navigate("/sell")}>
                Sell Material
              </button>
            </div>
          </div>
        )}
      </div>

      {selectedPost && (
        <div
          className="seller-modal-backdrop"
          onClick={closeSellerModal}
          role="dialog"
          aria-modal="true"
        >
          <div className="seller-modal" onClick={(e) => e.stopPropagation()}>
            <h2>Seller &amp; Product Details</h2>
            <div className="seller-modal-section">
              <p>
                <strong>Material:</strong> {selectedPost.type}
              </p>
              <p>
                <strong>Quantity:</strong> {selectedPost.quantity}
              </p>
              <p>
                <strong>Location:</strong> {selectedPost.location}
              </p>
            </div>
            <div className="seller-modal-section">
              <h3>Seller Information</h3>
              <p>
                <strong>Name:</strong>{" "}
                {selectedPost.sellerName || selectedPost.username || "N/A"}
              </p>
              <p>
                <strong>Email:</strong>{" "}
                {selectedPost.sellerEmail || selectedPost.email || "N/A"}
              </p>
              <p>
                <strong>Mobile:</strong>{" "}
                {selectedPost.sellerMobile || selectedPost.mobialNum || "N/A"}
              </p>
            </div>

            {user ? (
              <div className="seller-modal-section">
                <h3>Your Details (to be mailed)</h3>
                <p>
                  <strong>Name:</strong> {userName || "N/A"}
                </p>
                <p>
                  <strong>Email:</strong> {userEmail || "N/A"}
                </p>
                {userMobile && (
                  <p>
                    <strong>Mobile:</strong> {userMobile}
                  </p>
                )}
              </div>
            ) : (
              <p className="seller-modal-warn">
                Please login to send your details via mail to the seller.
              </p>
            )}

            {mailStatus && (
              <div
                className={
                  mailStatus.ok
                    ? "seller-modal-status success"
                    : "seller-modal-status error"
                }
              >
                {mailStatus.message}
              </div>
            )}

            <div className="seller-modal-actions">
              {user ? (
                <button
                  type="button"
                  className="mail-btn"
                  disabled={sendingMail}
                  onClick={handleSendMail}
                >
                  {sendingMail ? "Sending Mail..." : "Send Mail"}
                </button>
              ) : (
                <button
                  type="button"
                  className="mail-btn"
                  onClick={() => navigate("/login")}
                >
                  Login to Send Mail
                </button>
              )}
              <button
                type="button"
                className="close-btn"
                onClick={closeSellerModal}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Buy;
