"use client";

import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import styles from "./contact.module.css";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  phoneNumber: string;
  message: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    phoneNumber: "",
    message: "",
  });

  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);
    Swal.fire({
      icon: "success",
      title: "Message Sent!",
      text: "Thank you! Your message has been sent successfully.",
      confirmButtonColor: "#3b7ff5",
      background: "#0f172a",
      color: "#fff",
    });
    setFormData({
      name: "",
      email: "",
      subject: "",
      phoneNumber: "",
      message: "",
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (!isMounted) return null;

  return (
    <section
      id="contact"
      style={{
        background: "linear-gradient(180deg, #090f1e 0%, #060a14 100%)",
        padding: "clamp(40px, 6vw, 80px) clamp(16px, 4vw, 24px)",
        position: "relative",
        overflow: "hidden",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      {/* Glow background (Responsive Ellipse) */}
      <div
        style={{
          position: "absolute",
          width: "clamp(200px, 35vw, 450px)",
          height: "clamp(200px, 35vw, 450px)",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(59,127,245,0.07) 0%, transparent 70%)",
          bottom: "-5%",
          left: "-5%",
          filter: "blur(40px)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "1140px",
          margin: "0 auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div className={styles.contactContainer}>

          {/* ── Left card: info ── */}
          <div
            style={{
              border: "1px solid rgba(255, 255, 255, 0.06)",
              borderRadius: "16px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "clamp(24px, 4vw, 40px)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.02) 0%, transparent 100%)",
                pointerEvents: "none",
                borderRadius: "inherit",
              }}
            />

            <div>
              <p
                style={{
                  fontSize: "clamp(11px, 1vw, 12px)",
                  color: "rgba(255,255,255,0.35)",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  margin: "0 0 16px",
                }}
              >
                Get In Touch
              </p>
              <h2
                style={{
                  fontWeight: 700,
                  fontSize: "clamp(24px, 3.2vw, 38px)",
                  color: "#fff",
                  lineHeight: 1.2,
                  margin: "0 0 16px",
                }}
              >
                Let&apos;s start a <br />
                <span style={{ color: "#3b7ff5" }}>project together</span>
              </h2>
              <p
                style={{
                  fontSize: "clamp(14px, 1.2vw, 15px)",
                  color: "rgba(255,255,255,0.48)",
                  lineHeight: 1.6,
                  maxWidth: "340px",
                  margin: 0,
                }}
              >
                Have an idea or a question? Feel free to reach out. I am always
                open to discussing new opportunities.
              </p>
            </div>

            {/* Avatar */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                margin: "clamp(24px, 4vw, 32px) 0",
              }}
            >
              <div
                style={{
                  width: "clamp(60px, 6vw, 72px)",
                  height: "clamp(60px, 6vw, 72px)",
                  flexShrink: 0,
                  borderRadius: "50%",
                  background: "linear-gradient(145deg, #1e40af, #0c1b55)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "clamp(28px, 3vw, 34px)",
                  border: "2px solid rgba(255,255,255,0.15)",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
                }}
              >
                🧑‍💻
              </div>
              <div>
                <h4
                  style={{
                    fontWeight: 600,
                    fontSize: "clamp(16px, 1.3vw, 18px)",
                    color: "#fff",
                    margin: 0,
                  }}
                >
                  Hamza Arafat
                </h4>
                <p
                  style={{
                    fontSize: "clamp(12px, 1vw, 13px)",
                    color: "rgba(255,255,255,0.4)",
                    margin: "4px 0 0",
                  }}
                >
                  Front-End Developer
                </p>
              </div>
            </div>

            {/* Contact info */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 12,
                borderTop: "1px solid rgba(255,255,255,0.06)",
                paddingTop: 24,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ color: "#3b7ff5", fontSize: 14 }}>📧</span>
                <a
                  href="mailto:hamzaalatterde@gmail.com"
                  className={styles.contactLink}
                  style={{
                    color: "rgba(255,255,255,0.7)",
                    fontSize: "clamp(13px, 1.1vw, 14px)",
                    textDecoration: "none",
                    transition: "color 0.2s",
                    wordBreak: "break-word",
                  }}
                >
                  hamzaalatterde@gmail.com
                </a>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ color: "#3b7ff5", fontSize: 14 }}>📍</span>
                <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "clamp(13px, 1.1vw, 14px)" }}>
                  Egypt
                </span>
              </div>
            </div>
          </div>

          {/* ── Right card: form ── */}
          <div
            style={{
              border: "1px solid rgba(255, 255, 255, 0.08)",
              borderRadius: "16px",
              padding: "clamp(20px, 3vw, 32px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              background: "rgba(255, 255, 255, 0.01)",
            }}
          >
            <form
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "column", gap: 18 }}
            >
              <div className={styles.nameEmailGrid}>
                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "clamp(12px, 1vw, 13px)",
                      color: "rgba(255,255,255,0.6)",
                      marginBottom: 8,
                    }}
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className={styles.formInput}
                  />
                </div>
                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "clamp(12px, 1vw, 13px)",
                      color: "rgba(255,255,255,0.6)",
                      marginBottom: 8,
                    }}
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className={styles.formInput}
                  />
                </div>
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "clamp(12px, 1vw, 13px)",
                    color: "rgba(255,255,255,0.6)",
                    marginBottom: 8,
                  }}
                >
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project Inquiry / Hi!"
                  className={styles.formInput}
                />
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "clamp(12px, 1vw, 13px)",
                    color: "rgba(255,255,255,0.6)",
                    marginBottom: 8,
                  }}
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phoneNumber"
                  required
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  placeholder="+20 1XX XXX XXXX"
                  className={styles.formInput}
                />
              </div>

              <div style={{ display: "flex", flexDirection: "column" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "clamp(12px, 1vw, 13px)",
                    color: "rgba(255,255,255,0.6)",
                    marginBottom: 8,
                  }}
                >
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project details..."
                  className={styles.formInput}
                  style={{ resize: "none" }}
                />
              </div>

              <button type="submit" className={styles.sendBtn}>
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}