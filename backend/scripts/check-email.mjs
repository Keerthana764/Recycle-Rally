import fs from "node:fs";
import nodemailer from "nodemailer";

const env = Object.create(null);
for (const line of fs.readFileSync(".env", "utf8").split(/\r?\n/)) {
  if (!line || line.trim().startsWith("#") || !line.includes("=")) continue;
  const separator = line.indexOf("=");
  const name = line.slice(0, separator).trim();
  const value = line.slice(separator + 1).trim().replace(/^(["'])|(["'])$/g, "");
  env[name] = value;
}

const user = env.EMAIL_USER?.trim();
const pass = env.EMAIL_PASS?.replace(/\s/g, "");

if (!user || !pass) {
  console.error("Missing EMAIL_USER or EMAIL_PASS in backend/.env");
  process.exit(1);
}

if (!/^[A-Za-z]{16}$/.test(pass)) {
  console.error("EMAIL_PASS is not a 16-character Gmail App Password");
  process.exit(1);
}

const transporter = nodemailer.createTransport({
  service: "gmail",
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: { user, pass },
});

try {
  await transporter.verify();
  console.log("Gmail SMTP login verified successfully");
} catch (error) {
  console.error(`Gmail SMTP login failed (${error.responseCode || error.code || "unknown"})`);
  process.exit(1);
}
