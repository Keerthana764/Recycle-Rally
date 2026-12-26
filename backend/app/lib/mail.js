import nodemailer from "nodemailer";

const sendEmail = async (to, subject, otp, htmldata) => {
  const user = process.env.EMAIL_USER?.trim();
  const pass = process.env.EMAIL_PASS?.replace(/\s/g, "");

  if (!user || !pass) {
    return {
      ok: false,
      error: "Email credentials (EMAIL_USER / EMAIL_PASS) are not configured in backend/.env",
    };
  }

  if (!/^[A-Za-z]{16}$/.test(pass)) {
    return {
      ok: false,
      error:
        "EMAIL_PASS must be a 16-character Gmail App Password. Enable 2-Step Verification, create one, and replace the value in backend/.env.",
    };
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user,
      pass,
    },
  });

  const mailOptions = {
    from: `"RECYCLE RALLY" <${user}>`,
    to,
    subject,
    text: otp,
    html: htmldata,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    if (
      (Array.isArray(info.accepted) && info.accepted.length > 0) ||
      (typeof info.response === "string" &&
        info.response.toUpperCase().includes("OK"))
    ) {
      return { ok: true };
    }
    return { ok: false, error: "Email server did not accept the message" };
  } catch (error) {
    console.error("Error sending email:", error);
    return {
      ok: false,
      error:
        error?.responseCode === 535
          ? "Gmail rejected EMAIL_USER / EMAIL_PASS (535 Invalid login). Generate a 16-character Gmail App Password and update backend/.env."
          : error?.message || "Failed to send email",
    };
  }
};

export default sendEmail;
