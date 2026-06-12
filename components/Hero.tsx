"use client";

import { useEffect, useRef, useState } from "react";
// 1. استدعاء الكومبوننت الصحيح لمنع خطأ ReferenceError
import ProjectCard from "./ProjectCard";
import Contact from "./Contact";
import About from "./About";
import Project from "./Project";
import Footer from "./Footer";
import Link from "next/link";
import Image from "next/image";
// ─────────────────────────────────────────
// DATA
// ─────────────────────────────────────────
const techStack = [
  { name: "JavaScript", color: "#F7DF1E", bg: "#2a2400", icon: "JS" },
  { name: "Node.js", color: "#68A063", bg: "#0d2010", icon: "Node" },
  { name: "React", color: "#61DAFB", bg: "#001f2a", icon: "Re" },
  { name: "Next.js", color: "#ffffff", bg: "#1a1a1a", icon: "N" },
];

const stats = [
  { value: "99+", label: "Coding Hours", pos: { top: "12%", left: "0" } },
  { value: "5+", label: "Satisfied Clients", pos: { top: "5%", right: "0" } },
  {
    value: "10+",
    label: "Projects Completed",
    pos: { bottom: "20%", left: "0" },
  },
  {
    value: "1+",
    label: "Years of Experience",
    pos: { bottom: "6%", right: "0" },
  },
];

interface ExperienceType {
  role: string;
  company: string;
  year: string;
}
const socialLinks = [
  {
    name: "Instagram",
    href: "#",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        width="17"
        height="17"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="17" height="17">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

function ArrowIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M2.5 7H11.5M11.5 7L7.5 3M11.5 7L7.5 11"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ─────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────
export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Hero entrance animations
  useEffect(() => {
    const els = heroRef.current?.querySelectorAll(".anim-in");
    els?.forEach((el, i) => {
      const h = el as HTMLElement;
      h.style.opacity = "0";
      h.style.transform = "translateY(28px)";
      setTimeout(
        () => {
          h.style.transition = "opacity 0.8s ease, transform 0.8s ease";
          h.style.opacity = "1";
          h.style.transform = "translateY(0)";
        },
        120 + i * 140,
      );
    });
  }, []);

  // About scroll-reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const els = aboutRef.current?.querySelectorAll(".reveal");
            els?.forEach((el, i) => {
              const h = el as HTMLElement;
              setTimeout(() => {
                h.style.transition = "opacity 0.7s ease, transform 0.7s ease";
                h.style.opacity = "1";
                h.style.transform = "translateY(0)";
              }, i * 110);
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 },
    );
    if (aboutRef.current) observer.observe(aboutRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&f[]=satoshi@400,500,700&display=swap');

        :root {
          --accent: #3b7ff5;
          --accent-glow: rgba(59,127,245,0.38);
          --card: rgba(255,255,255,0.055);
          --card-border: rgba(255,255,255,0.09);
          --text-muted: rgba(255,255,255,0.48);
        }

        @keyframes float0 { 0%,100%{transform:translateY(0)}  50%{transform:translateY(-11px)} }
        @keyframes float1 { 0%,100%{transform:translateY(0)}  50%{transform:translateY(-14px)} }
        @keyframes float2 { 0%,100%{transform:translateY(0)}  50%{transform:translateY(-9px)}  }
        @keyframes float3 { 0%,100%{transform:translateY(0)}  50%{transform:translateY(-12px)} }

        .stat-card {
          position: absolute;
          background: rgba(255,255,255,0.07);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255,255,255,0.11);
          border-radius: 18px;
          padding: 16px 22px;
          min-width: 148px;
          z-index: 10;
          transition: border-color 0.3s, box-shadow 0.3s, transform 0.3s;
          cursor: default;
        }
        .stat-card:hover {
          border-color: rgba(59,127,245,0.35);
          box-shadow: 0 16px 36px rgba(0,0,0,0.35), 0 0 18px rgba(59,127,245,0.1);
        }
        .stat-val {
          font-family: 'Clash Display', sans-serif;
          font-weight: 700;
          font-size: 32px;
          color: #fff;
          line-height: 1;
          letter-spacing: -0.02em;
        }
        .stat-lbl {
          font-family: 'Satoshi', sans-serif;
          font-size: 12px;
          color: rgba(255,255,255,0.5);
          margin-top: 4px;
        }

        .about-card {
          background: var(--card);
          border: 1px solid var(--card-border);
          border-radius: 22px;
          transition: border-color 0.3s, background 0.3s;
        }
        .about-card:hover {
          background: rgba(255,255,255,0.075);
          border-color: rgba(255,255,255,0.13);
        }

        .soc {
          width: 40px; height: 40px;
          border-radius: 50%;
          background: rgba(255,255,255,0.07);
          border: 1px solid rgba(255,255,255,0.1);
          display: flex; align-items: center; justify-content: center;
          color: rgba(255,255,255,0.6);
          text-decoration: none;
          transition: background 0.2s, border-color 0.2s, color 0.2s, transform 0.2s;
        }
        .soc:hover {
          background: rgba(59,127,245,0.18);
          border-color: rgba(59,127,245,0.4);
          color: var(--accent);
          transform: translateY(-2px);
        }

        .tech-icon {
          width: 80px; height: 80px;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-weight: 700;
          font-size: 11px;
          font-family: 'Satoshi', sans-serif;
          cursor: default;
          transition: transform 0.2s, box-shadow 0.2s;
          letter-spacing: -0.02em;
        }
        .tech-icon:hover { transform: translateY(-3px) scale(1.1); }

        .btn-primary {
          background: var(--accent);
          color: #fff;
          border: none;
          border-radius: 100px;
          padding: 13px 30px;
          font-size: 15px;
          font-weight: 600;
          font-family: 'Satoshi', sans-serif;
          cursor: pointer;
          box-shadow: 0 5px 22px var(--accent-glow);
          transition: background 0.3s, transform 0.3s, box-shadow 0.3s;
        }
        .btn-primary:hover { background: #2d6ef0; transform: translateY(-2px); box-shadow: 0 8px 30px var(--accent-glow); }

        .btn-secondary {
          background: rgba(255,255,255,0.08);
          color: #fff;
          border: 1px solid rgba(255,255,255,0.13);
          border-radius: 100px;
          padding: 13px 30px;
          font-size: 15px;
          font-weight: 600;
          font-family: 'Satoshi', sans-serif;
          cursor: pointer;
          transition: background 0.3s, border-color 0.3s, transform 0.3s;
        }
        .btn-secondary:hover { background: rgba(255,255,255,0.14); border-color: rgba(255,255,255,0.22); transform: translateY(-2px); }

        .dot-grid {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(rgba(255,255,255,0.035) 1px, transparent 1px);
          background-size: 42px 42px;
          pointer-events: none;
        }

        .hero-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 40px;
          max-width: 1300px;
          margin: 0 auto;
          padding: 120px 40px 60px;
          width: 100%;
          position: relative;
          z-index: 1;
        }

        .about-grid {
          display: grid;
          grid-template-columns: 320px 1fr;
          gap: 18px;
          align-items: start;
        }

        .photo-wrap {
          position: relative;
          height: 520px;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .sc-0 { top: 12%;    left: -4px;  animation: float0 5s ease-in-out infinite; }
        .sc-1 { top: 5%;     right: -4px; animation: float1 6s ease-in-out infinite 0.8s; }
        .sc-2 { bottom: 20%; left: -4px;  animation: float2 4.5s ease-in-out infinite 0.4s; }
        .sc-3 { bottom: 6%;  right: -4px; animation: float3 5.5s ease-in-out infinite 1.2s; }

        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr;
            padding: 110px 28px 60px;
            gap: 0;
          }
          .photo-wrap {
            height: 420px;
            margin-top: 32px;
          }
          .stat-card { padding: 13px 18px; min-width: 130px; }
          .stat-val  { font-size: 26px; }

          .about-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 600px) {
          .hero-grid {
            padding: 100px 20px 50px;
          }
          .photo-wrap { height: 340px; }

          .stat-card { padding: 10px 14px; min-width: 110px; border-radius: 14px; }
          .stat-val   { font-size: 22px; }
          .stat-lbl   { font-size: 10px; }

          .sc-0 { top: 8%;    left: 0; }
          .sc-1 { top: 2%;    right: 0; }
          .sc-2 { bottom: 18%; left: 0; }
          .sc-3 { bottom: 4%;  right: 0; }

          .about-inner { padding: 60px 18px; }
          .about-card-pad { padding: 22px 20px !important; }

          .about-grid { gap: 14px; }

          .exp-row { grid-template-columns: 1fr auto !important; }
          .exp-company { display: none; }

          .tech-icon { width: 40px; height: 40px; font-size: 10px; }
        }

        @media (max-width: 400px) {
          .photo-wrap { height: 290px; }
          .stat-val { font-size: 18px; }
          .stat-card { min-width: 95px; padding: 8px 11px; }
        }

        .nav-links { display: flex; }
        @media (max-width: 700px) {
          .nav-links { display: none; }
          .navbar-inner { padding: 10px 20px; }
        }
      `}</style>

      {/* ════════════════════════════════════
          HERO SECTION
      ════════════════════════════════════ */}
      <section
        ref={heroRef}
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(135deg,#060a14 0%,#090f1e 45%,#0c1430 100%)",
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 720,
            height: 720,
            borderRadius: "50%",
            background:
              "radial-gradient(circle,rgba(22,68,200,0.22) 0%,transparent 65%)",
            top: "50%",
            right: -100,
            transform: "translateY(-50%)",
            filter: "blur(55px)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 360,
            height: 360,
            borderRadius: "50%",
            background:
              "radial-gradient(circle,rgba(59,127,245,0.1) 0%,transparent 70%)",
            top: "8%",
            left: "6%",
            filter: "blur(60px)",
            pointerEvents: "none",
          }}
        />
        <div className="dot-grid" />

        <div className="hero-grid">
          {/* LEFT */}
          <div>
            <div
              className="anim-in"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(59,127,245,0.12)",
                border: "1px solid rgba(59,127,245,0.28)",
                borderRadius: 100,
                padding: "6px 16px",
                marginBottom: 26,
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#3b7ff5",
                  display: "inline-block",
                  boxShadow: "0 0 8px #3b7ff5",
                }}
              />
              <span
                style={{
                  fontFamily: "'Satoshi',sans-serif",
                  fontSize: 11,
                  fontWeight: 700,
                  color: "rgba(59,127,245,0.95)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                Available for work
              </span>
            </div>

            <h1
              className="anim-in"
              style={{ marginBottom: 18, lineHeight: 1.12 }}
            >
              <span
                style={{
                  fontFamily: "'Clash Display',sans-serif",
                  fontWeight: 500,
                  fontSize: "clamp(28px,3.8vw,50px)",
                  color: "rgba(255,255,255,0.82)",
                  display: "block",
                }}
              >
                Hi! I&apos;m Hamza Arafat, building
              </span>
              <span
                style={{
                  fontFamily: "'Clash Display',sans-serif",
                  fontWeight: 700,
                  fontSize: "clamp(32px,5vw,62px)",
                  color: "#fff",
                  fontStyle: "italic",
                  display: "block",
                  letterSpacing: "-0.02em",
                }}
              >
                Digital Experiences.
              </span>
            </h1>

            <p
              className="anim-in"
              style={{
                fontFamily: "'Satoshi',sans-serif",
                fontSize: 15,
                lineHeight: 1.8,
                color: "rgba(255,255,255,0.48)",
                marginBottom: 38,
                maxWidth: 430,
              }}
            >
              From prototypes to production-ready systems,
              <br />I turn ideas into scalable, user-focused products.
            </p>

            <div
              className="anim-in"
              style={{ display: "flex", gap: 14, flexWrap: "wrap" }}
            >
              <button className="btn-primary">
                <Link href="#contact">Let's Connect</Link>
              </button>
              <Link href="#projects">
                <button className="btn-secondary">See My Work</button>
              </Link>
            </div>
          </div>

          {/* RIGHT */}
          <div className="photo-wrap anim-in">
            <div
              style={{
                position: "absolute",
                width: 370,
                height: 370,
                borderRadius: "50%",
                background:
                  "radial-gradient(circle at 36% 36%,#1a50c8 0%,#0c2262 55%,transparent 72%)",
                top: "50%",
                left: "50%",
                transform: "translate(-50%,-50%)",
                zIndex: 1,
              }}
            />

            <div
              style={{
              position: "absolute",
                width: 370,
                height: 370,
                borderRadius: "50%",
                background:
                  "radial-gradient(circle at 36% 36%,#1a50c8 0%,#0c2262 55%,transparent 72%)",
                top: "50%",
                left: "50%",
                transform: "translate(-50%,-50%)",
                zIndex: 2,
              }}
            >
              <div
                style={{
                  maxHeight:"300px",
                  transform: "translateY(-50%)",
                }}
              >
                <Image
                  src="/images/myimg.jpeg"
                  alt="Hamza Arafat"
                  width={300}
                  height={500}
                  style={{
                    borderRadius: "50%",
                    objectFit: "cover",
                    filter: "drop-shadow(0 0 12px rgba(59,127,245,0.3))",
                    position:"absolute",
                    top:"80%",
                    left:"8%",
                    transform:"translateY(10%)",
                  }}
                />{" "}
              </div>
            </div>

            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`stat-card sc-${i}`}
                style={s.pos as React.CSSProperties}
              >
                <div className="stat-val">{s.value}</div>
                <div className="stat-lbl">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
