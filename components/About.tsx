"use client";

import Link from "next/link";
import React, { useRef } from "react";

// بيانات افتراضية لروابط التواصل
const socialLinks = [
  { name: "GitHub", href: "https://github.com", icon: "🐙" },
  { name: "LinkedIn", href: "https://linkedin.com", icon: "💼" },
  { name: "Twitter", href: "https://twitter.com", icon: "🐦" },
];

// بيانات افتراضية للتقنيات
const techStack = [
  { name: "HTML", bg: "rgba(224, 76, 38, 0.1)", color: "#E04C26", icon: "🌐" },
  { name: "CSS", bg: "rgba(12, 115, 184, 0.1)", color: "#0C73B8", icon: "🎨" },
  {
    name: "JavaScript",
    bg: "rgba(247, 223, 30, 0.1)",
    color: "#F7DF1E",
    icon: "⚡",
  },
  {
    name: "React",
    bg: "rgba(97, 218, 251, 0.1)",
    color: "#61DAFB",
    icon: "⚛️",
  },
];

// 💡 تيبس عناصر الخبرة
interface ExperienceItem {
  role: string;
  company: string;
  year: string;
}

// 💡 تيبس الـ Props للكومبوننت
interface AboutProps {
  experience?: ExperienceItem[];
}

// 💡 التعديل: غيرنا الاسم هنا لـ experienceData لمنع أي تعارض
const experienceData: ExperienceItem[] = [
  { role: "Frontend Developer", company: "Self-Learning", year: "2025" },
  { role: "UI-UX Designer", company: "Self-Learning", year: "2025" },
];

export default function About({ experience }: AboutProps) {
  const Ref = useRef<HTMLElement>(null);

  const displayExperience = experience || experienceData;

  return (
    <section
      ref={Ref}
      id="about"
      className="about-inner"
      style={{
        background: "linear-gradient(180deg,#070c18 0%,#090f1e 100%)",
        padding: "96px 40px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="dot-grid" />
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle,rgba(22,68,200,0.09) 0%,transparent 65%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: 1250,
          margin: "0 auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Container العناوين */}
        <div
          style={{
            marginBottom: "56px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <p
            className="section-label"
            style={{
              margin: "0 auto 12px auto",
              display: "block",
              width: "fit-content",
              textAlign: "center",
            }}
          >
            Selected Work
          </p>

          <h2
            style={{
              margin: "0 auto",
              fontSize: "clamp(32px, 5vw, 52px)",
              fontWeight: 700,
              letterSpacing: "-0.035em",
              lineHeight: 1.1,
              color: "#f0ece6",
              fontFamily: "'Sora', sans-serif",
              maxWidth: "560px",
              textAlign: "center",
            }}
          >
            About me{" "}
            <span
              style={{
                color: "transparent",
                WebkitTextStroke: "1px rgba(240,236,230,0.35)",
              }}
            >
              always learning
            </span>
          </h2>

          <p
            style={{
              margin: "16px auto 0 auto",
              fontSize: "15px",
              color: "rgba(240,236,230,0.45)",
              lineHeight: 1.7,
              maxWidth: "420px",
              textAlign: "center",
            }}
          >
            creative, learner, problem-solver, focused, innovative, adaptable,
            ambitious, tech-savvy
          </p>
        </div>

        <div className="about-grid">
          {/* Profile card */}
          <div
            className="about-card reveal"
            style={{
              opacity: 1,
              transform: "translateY(0)",
              overflow: "hidden",
              transition: "all 0.6s ease-out",
            }}
          >
            <div
              style={{
                height: 240,
                background:
                  "linear-gradient(160deg,#1a4fc4 0%,#0c2262 50%,#060d28 100%)",
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "center",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "radial-gradient(ellipse at 50% 80%,rgba(59,127,245,0.2) 0%,transparent 60%)",
                }}
              />
              <div
                style={{
                  fontSize: 110,
                  lineHeight: 1,
                  position: "relative",
                  zIndex: 1,
                }}
              >
                🧑
              </div>
            </div>

            <div
              className="about-card-pad"
              style={{ padding: "22px 24px", textAlign: "center" }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  background: "rgba(25,25,45,0.9)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 100,
                  padding: "5px 14px",
                  marginBottom: 12,
                }}
              >
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: "#22c55e",
                    boxShadow: "0 0 7px #22c55e",
                  }}
                />
                <span
                  style={{
                    fontSize: 12,
                    color: "rgba(255,255,255,0.7)",
                    fontWeight: 500,
                  }}
                >
                  Available for work
                </span>
              </div>

              <h3
                style={{
                  fontFamily: "'Clash Display',sans-serif",
                  fontWeight: 700,
                  fontSize: 24,
                  color: "#fff",
                  letterSpacing: "0.04em",
                  marginBottom: 9,
                }}
              >
                HAMZA ARAFAT
              </h3>
              <p
                style={{
                  fontSize: 13,
                  color: "rgba(255,255,255,0.43)",
                  lineHeight: 1.65,
                  marginBottom: 20,
                }}
              >
                Create seamless experiences across web,
                <br />
                mobile, and desktop with one codebase.
              </p>

              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: 10,
                  marginBottom: 20,
                }}
              >
                {socialLinks.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    aria-label={s.name}
                    className="soc"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>

              <Link href="#contact">
                <button className="btn-primary" style={{ width: "100%" }}>
                  Let&apos;s Connect
                </button>
              </Link>
            </div>
          </div>

          {/* Right column */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div
              className="about-card about-card-pad reveal"
              style={{
                padding: "28px 30px",
                opacity: 1,
                transform: "translateY(0)",
                transition: "all 0.6s ease-out",
              }}
            >
              <h3
                style={{
                  fontFamily: "'Clash Display',sans-serif",
                  fontWeight: 600,
                  fontSize: 20,
                  color: "#fff",
                  marginBottom: 14,
                }}
              >
                Hi! I&apos;m Hamza Arafat,
              </h3>
              <p
                style={{
                  fontSize: 14,
                  color: "rgba(255,255,255,0.53)",
                  lineHeight: 1.82,
                  marginBottom: 12,
                }}
              >
                I am a Front-End Developer passionate about technology since
                childhood, starting my journey at the age of 13. I build
                responsive and user-friendly web interfaces using HTML, CSS,
                JavaScript, and React.
              </p>
              <p
                style={{
                  fontSize: 14,
                  color: "rgba(255,255,255,0.53)",
                  lineHeight: 1.82,
                }}
              >
                I enjoy turning ideas into clean, functional designs and
                continuously improving my skills through personal projects and
                practice.
              </p>
            </div>

            <div
              className="about-card about-card-pad reveal"
              style={{
                padding: "25px 20px",
                opacity: 1,
                transform: "translateY(0)",
                transition: "all 0.6s ease-out",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  flexWrap: "wrap",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Clash Display',sans-serif",
                    fontWeight: 600,
                    fontSize: 20,
                    color: "#fff",
                    whiteSpace: "nowrap",
                  }}
                >
                  My Tech Stack:
                </span>
                <div style={{ display: "flex", gap: 30, flexWrap: "wrap" }}>
                  {techStack.map((t) => (
                    <div
                      key={t.name}
                      title={t.name}
                      className="tech-icon"
                      style={{
                        background: t.bg,
                        border: `1.5px solid ${t.color}28`,
                        color: t.color,
                      }}
                    >
                      {t.icon}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div
              className="about-card about-card-pad reveal"
              style={{
                padding: "24px 30px",
                opacity: 1,
                transform: "translateY(0)",
                transition: "all 0.6s ease-out",
              }}
            >
              <h3
                style={{
                  fontFamily: "'Clash Display',sans-serif",
                  fontWeight: 600,
                  fontSize: 16,
                  color: "#fff",
                  marginBottom: 18,
                }}
              >
                Experience
              </h3>
              {/* 💡 بنقرأ هنا من displayExperience المضمونة والمنفصلة تماماً عن أي تعارض */}
              {displayExperience.map((exp, i) => (
                <div
                  key={i}
                  className="exp-row"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr auto",
                    alignItems: "center",
                    padding: "13px 0",
                    gap: 8,
                    borderBottom:
                      i < displayExperience.length - 1
                        ? "1px solid rgba(255,255,255,0.07)"
                        : "none",
                  }}
                >
                  <span
                    style={{
                      fontSize: 13.5,
                      color: "rgba(255,255,255,0.85)",
                      fontWeight: 500,
                    }}
                  >
                    {exp.role}
                  </span>
                  <span
                    className="exp-company"
                    style={{ fontSize: 13, color: "rgba(255,255,255,0.43)" }}
                  >
                    {exp.company}
                  </span>
                  <span
                    style={{
                      fontSize: 13,
                      color: "rgba(255,255,255,0.33)",
                      textAlign: "right",
                    }}
                  >
                    {exp.year}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
