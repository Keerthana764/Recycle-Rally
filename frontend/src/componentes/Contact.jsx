import React, { useState } from "react";
import "./contact.css";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3000";

function Contact() {
  const [form, setForm] = useState({
    first: "",
    last: "",
    mobile: "",
    email: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        setFeedback({ ok: false, text: `Server error (${res.status}). Please try again.` });
        return;
      }
      const data = await res.json();
      if (res.ok && data.ok) {
        setFeedback({ ok: true, text: data.message });
        setForm({ first: "", last: "", mobile: "", email: "", message: "" });
      } else {
        setFeedback({ ok: false, text: data.error || "Unable to send message." });
      }
    } catch (error) {
      console.error("Contact form error:", error);
      setFeedback({ ok: false, text: "Unable to reach server. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="fieldone">
          <input
            type="text"
            placeholder="Firstname"
            value={form.first}
            minLength={2}
            maxLength={40}
            onChange={(e) => setForm({ ...form, first: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Lastname"
            maxLength={40}
            value={form.last}
            onChange={(e) => setForm({ ...form, last: e.target.value })}
          />
        </div>
        <div className="fieldtwo">
          <input
            type="tel"
            placeholder="10-digit Mobile"
            pattern="\d{10}"
            maxLength={10}
            title="Enter a valid 10-digit mobile number"
            value={form.mobile}
            onChange={(e) => setForm({ ...form, mobile: e.target.value })}
          />
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </div>
        <textarea
          placeholder="Message (min 10 characters)"
          minLength={10}
          maxLength={1000}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          required
        ></textarea>
        <div className="btnfeild">
          <button type="submit" disabled={submitting}>
            {submitting ? "Sending..." : "Submit"}
          </button>
        </div>
        {feedback && (
          <div
            className={`alert-banner ${feedback.ok ? "alert-success" : "alert-error"}`}
            style={{ marginTop: "16px" }}
            role="status"
          >
            {feedback.text}
          </div>
        )}
      </form>
    </>
  );
}

export default Contact;
