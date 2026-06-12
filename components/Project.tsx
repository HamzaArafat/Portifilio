"use client";

import React, { useRef } from "react";
import ProjectCard from "./ProjectCard";

// أيقونة السهم المستقلة بالـ Projects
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

// ١. بنعرّف شكل الداتا اللي هتيجي في البروجكت الواحد
interface ProjectItem {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  href: string;
}

// ٢. بنمرر الـ Type للـ Props بتاعة الكومبوننت
interface ProjectsProps {
  projects?: ProjectItem[];
  viewAllHref?: string;
}

// 💡 التعديل هنا: غيرنا الاسم لـ projectsData عشان نمنع التعارض
const projectsData: ProjectItem[] = [
  {
    id: 1,
    title: "E-Commerce",
    description:
      "A store built with React, featuring dynamic product pages, a custom shopping cart, and Stripe integration for payments.",
    image: "/images/Screenshot (445).png",
    tags: ["React JS", "Tailwind CSS"],
    href: "#",
  },
  {
    id: 2,
    title: "Company Website",
    description:
      "A modern website for a company, featuring a responsive design and smooth user experience.",
    image: "/images/Screenshot (121).png",
    tags: ["HTML", "CSS", "JS"],
    href: "#",
  },
  {
    id: 3,
    title: "Eductional Platform",
    description:
      "An educational platform, offering interactive courses and a personalized learning experience.",
    image: "/images/Screenshot (446).png",
    tags: ["React", "Tailwind"],
    href: "#",
  },
];

export default function Projects({
  projects, // الـ props القادمة من الخارج إذا وجدت
  viewAllHref = "#",
}: ProjectsProps) {
  const sectionRef = useRef(null);

  // 💡 هنا بنقوله: لو مفيش projects جاية من الـ Props، استخدم المصفوفة المحلية projectsData
  const displayProjects = projects || projectsData;

  return (
    <>
      <style>{`
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
 
        @media (max-width: 768px) {
          .projects-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
        }
 
        .section-label {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(240,236,230,0.4);
          font-family: 'DM Mono', monospace;
          margin-bottom: 16px;
        }
 
        .section-label::before {
          content: '';
          display: block;
          width: 20px;
          height: 1px;
          background: rgba(240,236,230,0.3);
        }
      `}</style>

      <section
        ref={sectionRef}
        id="projects"
        style={{
          width: "100%",
          padding: "96px 0",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        <div
          style={{
            maxWidth: "1250px",
            margin: "0 auto",
            padding: "0 24px",
          }}
        >
          {/* Header */}
          <div style={{ marginBottom: "56px" }}>
            <p className="section-label">Selected Work</p>
            <h2
              style={{
                margin: 0,
                fontSize: "clamp(32px, 5vw, 52px)",
                fontWeight: 700,
                letterSpacing: "-0.035em",
                lineHeight: 1.1,
                color: "#f0ece6",
                fontFamily: "'Sora', sans-serif",
                maxWidth: "560px",
              }}
            >
              Projects that{" "}
              <span
                style={{
                  color: "transparent",
                  WebkitTextStroke: "1px rgba(240,236,230,0.35)",
                }}
              >
                push boundaries
              </span>
            </h2>
            <p
              style={{
                marginTop: "16px",
                fontSize: "15px",
                color: "rgba(240,236,230,0.45)",
                lineHeight: 1.7,
                maxWidth: "420px",
              }}
            >
              A curated selection of work — from design systems to full-stack
              products.
            </p>
          </div>

          {/* Grid */}
          <div className="projects-grid">
            {/* 💡 بنعمل خريطة (Map) للمتغير displayProjects المضمون التايب بتاعه */}
            {displayProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          {/* Footer CTA */}
          <div
            style={{
              marginTop: "56px",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <a
              href={viewAllHref}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "14px",
                fontWeight: 500,
                fontFamily: "'DM Sans', sans-serif",
                color: "rgba(240,236,230,0.55)",
                textDecoration: "none",
                borderBottom: "1px solid rgba(240,236,230,0.15)",
                paddingBottom: "2px",
                letterSpacing: "0.01em",
                transition: "color 0.2s ease, border-color 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#f0ece6";
                e.currentTarget.style.borderBottomColor =
                  "rgba(240,236,230,0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "rgba(240,236,230,0.55)";
                e.currentTarget.style.borderBottomColor =
                  "rgba(240,236,230,0.15)";
              }}
            >
              View all projects
              <ArrowIcon />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
