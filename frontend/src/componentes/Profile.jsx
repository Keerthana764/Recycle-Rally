import { useState, useEffect, useContext } from "react";
import "./profile.css";
import DataContext from "../dataContext/DataContext";
import { useNavigate } from "react-router-dom";
import { CiLocationOn } from "react-icons/ci";
import { GiWeight } from "react-icons/gi";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3000";

function Profile() {
  const { userID, token, logout } = useContext(DataContext);
  const [postes, setPostes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userdetail, setUserdetail] = useState({});
  const [actionBusyId, setActionBusyId] = useState("");
  const [actionMsg, setActionMsg] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!userID || !token) {
      setLoading(false);
      return;
    }

    const authHeaders = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };

    const fetchPosts = async () => {
      try {
        const poste = await fetch(`${API_BASE}/api/posts/getpost`, {
          method: "POST",
          headers: authHeaders,
          body: JSON.stringify({ userID }),
        });
        const jsonpost = await poste.json();
        setPostes(
          Array.isArray(jsonpost?.insertresponse) ? jsonpost.insertresponse : []
        );
      } catch (error) {
        console.error("Error fetching posts:", error);
      } finally {
        setLoading(false);
      }
    };

    const fetchuserdetails = async () => {
      try {
        const poste = await fetch(`${API_BASE}/api/user/userdetails`, {
          method: "POST",
          headers: authHeaders,
          body: JSON.stringify({ userID }),
        });
        const jsonpost = await poste.json();
        if (jsonpost?.dbresponsre?.[0]) {
          setUserdetail(jsonpost.dbresponsre[0]);
        }
      } catch (error) {
        console.error("Error fetching userdetails:", error);
      }
    };

    fetchPosts();
    fetchuserdetails();
  }, [userID, token]);

  const handleToggleStatus = async (post) => {
    const nextStatus = post.status === "sold" ? "available" : "sold";
    setActionBusyId(post._id);
    setActionMsg(null);
    try {
      const res = await fetch(`${API_BASE}/api/posts`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ id: post._id, status: nextStatus }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setPostes((prev) =>
          prev.map((item) =>
            item._id === post._id ? { ...item, status: nextStatus } : item
          )
        );
        setActionMsg({ ok: true, text: `Listing marked as ${nextStatus}.` });
      } else {
        setActionMsg({ ok: false, text: data.error || "Failed to update listing status." });
      }
    } catch (error) {
      console.error("Status update error:", error);
      setActionMsg({ ok: false, text: "Unable to update listing status." });
    } finally {
      setActionBusyId("");
    }
  };

  const confirmDeletePost = async () => {
    if (!deleteTarget) return;
    const postId = deleteTarget._id;
    setActionBusyId(postId);
    setActionMsg(null);
    try {
      const res = await fetch(`${API_BASE}/api/posts`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ _id: postId }),
      });
      const data = await res.json();
      if (res.ok && data.message) {
        setPostes((prev) => prev.filter((item) => item._id !== postId));
        setActionMsg({ ok: true, text: "Listing deleted successfully." });
      } else {
        setActionMsg({ ok: false, text: data.error || "Failed to delete listing." });
      }
    } catch (error) {
      console.error("Delete post error:", error);
      setActionMsg({ ok: false, text: "Unable to delete listing." });
    } finally {
      setActionBusyId("");
      setDeleteTarget(null);
    }
  };

  return (
    <>
      <div className="profile-nav">
        <div
          className="logo"
          onClick={() => {
            navigate("/");
          }}
        >
          <img src="/pixelcut-export.jpeg" alt="logo" />
          <p>RECYCLE RALLY</p>
        </div>
        <div className="profile-nav-actions">
          <button type="button" className="btn-secondary" onClick={() => navigate("/")}>
            Home
          </button>
          <button type="button" className="btn-secondary" onClick={() => navigate("/buy")}>
            Buy
          </button>
          <button type="button" className="btn-primary" onClick={() => navigate("/sell")}>
            Sell Material
          </button>
          <button
            type="button"
            className="btn-outline"
            onClick={() => {
              logout();
              navigate("/");
            }}
          >
            Logout
          </button>
        </div>
      </div>
      <div className="profile-card">
        <div className="p-one">
          <img
            src="https://static.vecteezy.com/system/resources/thumbnails/002/387/693/small_2x/user-profile-icon-free-vector.jpg"
            alt="profile img"
          />
        </div>
        <div className="p-two">
          <h2>PROFILE</h2>
          <p>{userdetail.name || "Name not available"}</p>
          <p>{userdetail.email || "Email not available"}</p>
          <p>{userdetail.mobialNum || "Mobile not available"}</p>
        </div>
      </div>
      <hr />
      <div className="profile-post-cards">
        <h1>YOUR LISTED PRODUCTS</h1>
        {actionMsg && (
          <div
            className={`alert-banner ${actionMsg.ok ? "alert-success" : "alert-error"}`}
            style={{ maxWidth: "560px", margin: "0 auto 20px" }}
            role="status"
          >
            {actionMsg.text}
          </div>
        )}
        {loading ? (
          <div className="profile-empty"><p>Loading your products...</p></div>
        ) : postes.length === 0 ? (
          <div className="profile-empty">
            <p>You haven't posted any materials yet.</p>
            <button type="button" className="btn-primary" onClick={() => navigate("/sell")}>
              Sell Your First Material
            </button>
          </div>
        ) : (
          <div className="profile-post-grid">
            {postes.map((val) => {
              const isSold = val.status === "sold";
              const isBusy = actionBusyId === val._id;
              return (
                <div className="card" key={val._id}>
                  <div className="one">
                    <img src={val.imageUrl} alt="productimg" />
                  </div>
                  <div className="two">
                    <div className="profile-card-head">
                      <h3>{val.type}</h3>
                      <span className={`profile-status-badge ${isSold ? "sold" : "available"}`}>
                        {isSold ? "SOLD" : "AVAILABLE"}
                      </span>
                    </div>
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
                    <div className="profile-card-actions">
                      <button type="button" onClick={() => navigate("/buy")}>
                        View
                      </button>
                      <button
                        type="button"
                        className="btn-sold"
                        disabled={isBusy}
                        onClick={() => handleToggleStatus(val)}
                      >
                        {isSold ? "Mark Available" : "Mark Sold"}
                      </button>
                      <button
                        type="button"
                        className="btn-delete"
                        disabled={isBusy}
                        onClick={() => setDeleteTarget(val)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {deleteTarget && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setDeleteTarget(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginBottom: "8px", color: "#991b1b" }}>Delete Listing</h3>
            <p style={{ color: "var(--text-muted)", marginBottom: "18px" }}>
              Are you sure you want to permanently delete{" "}
              <strong>{deleteTarget.type}</strong>?
            </p>
            <div className="dialog-actions" style={{ justifyContent: "flex-end" }}>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setDeleteTarget(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn-primary"
                style={{ background: "#dc2626", boxShadow: "none" }}
                disabled={actionBusyId === deleteTarget._id}
                onClick={confirmDeletePost}
              >
                {actionBusyId === deleteTarget._id ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
export default Profile;
