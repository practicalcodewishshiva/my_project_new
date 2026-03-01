import { env } from "../../config/env";
import type { ApplicantDto } from "./applicants.types";

const nodemailer = require("nodemailer") as {
  createTransport: (config: Record<string, unknown>) => {
    sendMail: (payload: Record<string, unknown>) => Promise<unknown>;
    verify: () => Promise<unknown>;
  };
};

const clean = (value: string | undefined) => (value || "").trim();
const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

let missingSmtpWarned = false;
let smtpVerified = false;

const createTransport = () => {
  const user = clean(env.EMAIL_USER);
  const pass = clean(env.EMAIL_PASS);
  if (!user || !pass) {
    if (!missingSmtpWarned) {
      console.warn("Applicant emails: missing EMAIL_USER or EMAIL_PASS, skipping.");
      missingSmtpWarned = true;
    }
    return null;
  }
  const host = clean(env.SMTP_HOST) || "smtp.gmail.com";
  const port = env.SMTP_PORT || 587;
  const secure = Boolean(env.SMTP_SECURE) || port === 465;
  return nodemailer.createTransport({ host, port, secure, auth: { user, pass } });
};

const sendMail = async (opts: { to: string; subject: string; html: string; text: string }) => {
  const transport = createTransport();
  if (!transport) return;
  if (!smtpVerified) {
    try {
      await transport.verify();
      smtpVerified = true;
    } catch (e) {
      console.error("Applicant email SMTP verify failed:", e);
      return;
    }
  }
  const from = clean(env.COMPANY_EMAIL) || clean(env.EMAIL_FROM) || clean(env.EMAIL_USER);
  if (!from) {
    console.warn("Applicant email: no COMPANY_EMAIL/EMAIL_FROM/EMAIL_USER set.");
    return;
  }
  await transport.sendMail({
    from: `Proteccio Data <${from}>`,
    to: opts.to,
    subject: opts.subject,
    text: opts.text,
    html: opts.html,
  });
};

export const applicantEmailService = {
  async sendOnApplication(applicant: ApplicantDto, jobTitle: string) {
    if (!env.ENABLE_APPLICANT_EMAIL_NOTIFICATIONS) return;

    const applicantName = clean(applicant.name) || "Applicant";
    const applicantEmail = clean(applicant.email);
    const adminEmail = clean(env.ADMIN_EMAIL) || "Contact@protecciodata.com";
    const companyEmail = clean(env.COMPANY_EMAIL) || "Contact@protecciodata.com";

    const greetingSubject = "Thank You for Applying – Proteccio Data";
    const greetingText = [
      `Dear ${applicantName},`,
      "",
      "Thank you for applying to Proteccio Data.",
      `We have received your application for the position: ${jobTitle}.`,
      "",
      "Our team will review your profile and get in touch if there is a fit.",
      "",
      "Best regards,",
      "Proteccio Data Team",
      companyEmail ? `Contact: ${companyEmail}` : "",
    ].join("\n");

    const greetingHtml = `
      <div style="font-family: Arial, sans-serif; color:#0f172a; line-height:1.5;">
        <p>Dear ${escapeHtml(applicantName)},</p>
        <p>Thank you for applying to Proteccio Data.</p>
        <p>We have received your application for the position: <strong>${escapeHtml(jobTitle)}</strong>.</p>
        <p>Our team will review your profile and get in touch if there is a fit.</p>
        <p>Best regards,<br/>Proteccio Data Team</p>
        ${companyEmail ? `<p>Contact: ${escapeHtml(companyEmail)}</p>` : ""}
      </div>
    `;

    const adminSubject = "New Job Application – One person applied";
    const adminText = [
      "Hello Admin,",
      "",
      "A new job application has been submitted.",
      "",
      `Applicant: ${applicantName} (${applicantEmail})`,
      `Position: ${jobTitle}`,
      "",
      "Please log in to the admin dashboard to review.",
    ].join("\n");

    const adminHtml = `
      <div style="font-family: Arial, sans-serif; color:#0f172a; line-height:1.5;">
        <p>Hello Admin,</p>
        <p>A new job application has been submitted.</p>
        <p><strong>Applicant:</strong> ${escapeHtml(applicantName)} (${escapeHtml(applicantEmail)})</p>
        <p><strong>Position:</strong> ${escapeHtml(jobTitle)}</p>
        <p>Please log in to the admin dashboard to review.</p>
      </div>
    `;

    const promises: Promise<void>[] = [];
    if (applicantEmail) {
      promises.push(sendMail({ to: applicantEmail, subject: greetingSubject, html: greetingHtml, text: greetingText }));
    }
    if (adminEmail) {
      promises.push(sendMail({ to: adminEmail, subject: adminSubject, html: adminHtml, text: adminText }));
    }
    const results = await Promise.allSettled(promises);
    results.forEach((r) => {
      if (r.status === "rejected") console.error("Applicant email failed:", r.reason);
    });
  },
};
