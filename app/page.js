"use client";

import { useState, useEffect, useRef } from "react";

// Make sure tailwind.config.js includes:
// fontFamily: { syne: ['Syne', 'sans-serif'], mono: ['DM Mono', 'monospace'] }

const NAV_LINKS = ["About", "Projects", "Skills", "Experience", "Contact"];

const SKILLS = [
  { name: "React JS",     level: 90, icon: "⚛️" },
  { name: "Next.js",      level: 85, icon: "▲"  },
  { name: "JavaScript",   level: 88, icon: "JS" },
  { name: "HTML5",        level: 95, icon: "🌐" },
  { name: "CSS3",         level: 92, icon: "🎨" },
  { name: "Tailwind CSS", level: 87, icon: "💨" },
  { name: "Shadcn UI",    level: 80, icon: "🧩" },
  { name: "Material UI",  level: 78, icon: "📐" },
];

const PROJECTS = [
  {
    title: "Job Board App",
    desc:  "A React/Next.js recruitment platform with Job Seeker and Recruiter flows — branded onboarding and role-based navigation.",
    url:   "https://reactapp-tawny-chi.vercel.app/",
    tags:  ["Next.js", "React", "Vercel"],
    accent: "#00e5ff",
    icon:  "💼",
  },
  {
    title: "Cali Web Studios",
    desc:  "Landing page for a US-based web design agency highlighting premium website services and a $7M+ client revenue stat.",
    url:   "https://www.caliwebstudios.com/lp/website-builder/",
    tags:  ["HTML", "CSS", "Landing Page"],
    accent: "#7c3aed",
    icon:  "🌐",
  },
  {
    title: "The Apptitude",
    desc:  "Corporate website for a US digital transformation company — mobile apps, game dev, AR/VR, and AI solutions.",
    url:   "https://www.theapptitude.com/",
    tags:  ["React", "CSS", "Corporate"],
    accent: "#f59e0b",
    icon:  "📱",
  },
  {
    title: "Weather Ways",
    desc:  "App landing page combining real-time weather intelligence with live traffic routing to help commuters get home safely.",
    url:   "https://weatherways.com/",
    tags:  ["HTML", "CSS", "App Landing"],
    accent: "#10b981",
    icon:  "🌦️",
  },
  {
    title: "Athlinc",
    desc:  "Sports recruiting platform connecting athletes, coaches, and clubs to discover opportunities and build winning teams.",
    url:   "https://athlinc.com/",
    tags:  ["HTML", "CSS", "App Landing"],
    accent: "#ef4444",
    icon:  "🏆",
  },
];

const EXPERIENCE = [
  {
    company:     "SANDS TECH",
    role:        "Mid-Level Front-end Engineer",
    period:      "Oct 2024 – Feb 2026",
    accentColor: "#00e5ff",
    points: [
      "Converted Figma designs into responsive, pixel-perfect HTML/CSS code.",
      "Built dynamic web applications with React JS.",
      "Worked with Shadcn UI, Material UI, and Chakra UI libraries.",
      "Migrated a custom website to Next.JS — enabling SSR and improving SEO.",
      "Created fast, responsive UIs using Tailwind CSS utility-first approach.",
    ],
  },
  {
    company:     "SYBRID PRIVATE LIMITED",
    role:        "Front End Developer",
    period:      "Sep 2023 – Aug 2024",
    accentColor: "#7c3aed",
    points: [
      "Translated Figma UI/UX designs into interactive web pages using HTML5, CSS3, JS.",
      "Converted Photoshop PSDs into high-quality HTML/CSS with design integrity.",
      "Built responsive layouts with Bootstrap and cross-browser compatibility.",
      "Ensured full mobile responsiveness across all web pages.",
    ],
  },
];

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [mouse,    setMouse]    = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    const onMouse  = (e) => setMouse({ x: e.clientX, y: e.clientY });
    window.addEventListener("scroll", onScroll);
    window.addEventListener("mousemove", onMouse);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouse);
    };
  }, []);

  const goTo = (id) =>
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });

  return (
    <div
      className="bg-[#050810] text-[#e8eaf0] overflow-x-hidden min-h-screen"
      style={{ fontFamily: "'DM Mono', monospace" }}
    >
      {/* ── Fonts + tiny keyframes ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Mono:wght@300;400;500&display=swap');
        html { scroll-behavior: smooth; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:.2} }
        .dot-blink { animation: blink 2s ease-in-out infinite; }
      `}</style>

      {/* ── Cursor glow ── */}
      <div
        className="fixed pointer-events-none z-0 w-[600px] h-[600px] rounded-full -translate-x-1/2 -translate-y-1/2"
        style={{
          left: mouse.x,
          top:  mouse.y,
          transition: "left .15s ease, top .15s ease",
          background: "radial-gradient(circle, rgba(0,229,255,0.045) 0%, transparent 70%)",
        }}
      />

      {/* ══════════════════════════════════════
          NAV
      ══════════════════════════════════════ */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-16 py-5 transition-all duration-300 ${
          scrolled
            ? "bg-[#050810]/85 backdrop-blur-xl border-b border-white/[0.07]"
            : ""
        }`}
      >
        <span
          className="font-black text-2xl tracking-tighter bg-gradient-to-br from-white to-[#00e5ff] bg-clip-text text-transparent"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          AR.
        </span>

        <ul className="hidden md:flex gap-8 list-none m-0 p-0">
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <button
                onClick={() => goTo(link)}
                className="bg-transparent border-none cursor-pointer text-[0.72rem] tracking-[0.13em] uppercase text-gray-500 hover:text-[#00e5ff] transition-colors duration-200"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                {link}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* ══════════════════════════════════════
          HERO
      ══════════════════════════════════════ */}
      <div
        id="about"
        ref={heroRef}
        className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 overflow-hidden"
      >
        {/* grid bg */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,229,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(0,229,255,0.04) 1px,transparent 1px)",
            backgroundSize: "60px 60px",
            maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%,black,transparent)",
          }}
        />

        <div className="relative z-10">
          {/* available badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full border border-[#00e5ff]/30 text-[#00e5ff] w-fit"
            style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.7rem", letterSpacing: "0.15em" }}
          >
            <span className="dot-blink w-1.5 h-1.5 rounded-full bg-[#00e5ff] shadow-[0_0_8px_#00e5ff]" />
            Available for new opportunities
          </div>

          {/* name */}
          <h1
            className="font-black leading-[0.9] tracking-[-0.04em] mb-6"
            style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(4rem,10vw,8rem)" }}
          >
            <span className="block text-white">Ali</span>
            <span className="block bg-gradient-to-r from-[#00e5ff] to-[#7c3aed] bg-clip-text text-transparent">
              Raza
            </span>
          </h1>

          <p className="text-base text-gray-400 max-w-md leading-relaxed mb-12">
            Front-End Developer crafting pixel-perfect, performant web experiences
            with React, Next.js &amp; Tailwind CSS.
          </p>

          <div className="flex gap-4 flex-wrap">
            <button
              onClick={() => goTo("Contact")}
              className="px-8 py-3.5 bg-[#00e5ff] text-black font-bold text-sm tracking-wide uppercase rounded cursor-pointer shadow-[0_0_30px_rgba(0,229,255,0.25)] hover:-translate-y-0.5 hover:shadow-[0_0_50px_rgba(0,229,255,0.4)] transition-all duration-200 border-none"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Get in touch
            </button>
            <button
              onClick={() => goTo("Experience")}
              className="px-8 py-3.5 bg-transparent text-[#e8eaf0] font-bold text-sm tracking-wide uppercase rounded cursor-pointer border border-white/[0.07] hover:border-[#00e5ff] hover:text-[#00e5ff] transition-all duration-200"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              View work
            </button>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          ABOUT
      ══════════════════════════════════════ */}
      <section id="about-detail" className="max-w-5xl mx-auto px-6 md:px-16 py-28">
        <p className="text-[0.7rem] tracking-[0.2em] uppercase text-[#00e5ff] mb-3">// about me</p>
        <h2
          className="font-black text-4xl md:text-5xl tracking-tighter text-white leading-tight mb-12"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          Crafting the web,<br />one component at a time.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div className="text-[0.9rem] text-gray-400 leading-[1.9] space-y-5">
            <p>
              I'm a Front-End Developer based in Karachi with 2+ years of professional
              experience building modern, responsive web applications.
            </p>
            <p>
              My journey spans from translating Figma &amp; Photoshop designs into
              living interfaces, to architecting full React applications with
              optimized Next.js frameworks.
            </p>
            <p>
              Bachelor's in Computer Science — Sir Syed University of Engineering
              and Technology, Karachi (2020–2024).
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {[
              { n: "2+", d: "Years professional experience" },
              { n: "2",  d: "Companies worked at"           },
              { n: "5+", d: "Core technologies mastered"    },
            ].map(({ n, d }) => (
              <div
                key={d}
                className="p-6 border border-white/[0.07] rounded-xl bg-[#0d1117] hover:border-[#00e5ff]/30 transition-colors duration-200"
              >
                <div
                  className="font-black text-4xl text-[#00e5ff]"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  {n}
                </div>
                <div className="text-xs text-gray-500 mt-1">{d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          PROJECTS
      ══════════════════════════════════════ */}
      <section id="projects" className="max-w-5xl mx-auto px-6 md:px-16 py-28">
        <p className="text-[0.7rem] tracking-[0.2em] uppercase text-[#00e5ff] mb-3">// projects</p>
        <h2
          className="font-black text-4xl md:text-5xl tracking-tighter text-white leading-tight mb-12"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          Things I've<br />built.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROJECTS.map((p) => (
            <div
              key={p.title}
              className="flex flex-col border border-white/[0.07] rounded-xl bg-[#0d1117] overflow-hidden hover:-translate-y-1.5 hover:shadow-[0_20px_60px_rgba(0,0,0,0.45)] transition-all duration-200"
            >
              {/* top */}
              <div className="flex items-start justify-between p-6 pb-0">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: `${p.accent}18`, border: `1px solid ${p.accent}35` }}
                >
                  {p.icon}
                </div>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-500 hover:text-[#00e5ff] text-xl transition-colors no-underline leading-none"
                >
                  ↗
                </a>
              </div>

              {/* body */}
              <div className="flex flex-col flex-1 gap-3 p-6">
                <div
                  className="font-bold text-[1rem] text-white"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  {p.title}
                </div>
                <div className="text-[0.8rem] text-gray-400 leading-relaxed flex-1">{p.desc}</div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[0.65rem] tracking-wide px-2.5 py-1 rounded-full border border-white/[0.07] text-gray-500"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* footer */}
              <div className="px-6 py-4 border-t border-white/[0.07]">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[0.72rem] tracking-[0.1em] uppercase text-gray-500 hover:text-[#00e5ff] transition-colors no-underline"
                >
                  Visit site →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════
          SKILLS
      ══════════════════════════════════════ */}
      <section id="skills" className="max-w-5xl mx-auto px-6 md:px-16 py-28">
        <p className="text-[0.7rem] tracking-[0.2em] uppercase text-[#00e5ff] mb-3">// skills</p>
        <h2
          className="font-black text-4xl md:text-5xl tracking-tighter text-white leading-tight mb-12"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          Technologies I<br />work with.
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {SKILLS.map((skill) => (
            <div
              key={skill.name}
              className="p-5 border border-white/[0.07] rounded-xl bg-[#0d1117] hover:border-[#00e5ff]/40 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,229,255,0.08)] transition-all duration-200 cursor-default"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-9 h-9 rounded-lg bg-[#00e5ff]/[0.08] flex items-center justify-center text-[#00e5ff] font-bold text-[0.75rem]"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  {skill.icon}
                </div>
                <span className="text-[0.7rem] text-gray-500">{skill.level}%</span>
              </div>
              <div
                className="font-bold text-[0.9rem] text-white mb-3"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                {skill.name}
              </div>
              <div className="h-[3px] bg-white/[0.06] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${skill.level}%`,
                    background: "linear-gradient(90deg, #00e5ff, #7c3aed)",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════
          EXPERIENCE
      ══════════════════════════════════════ */}
      <section id="experience" className="max-w-5xl mx-auto px-6 md:px-16 py-28">
        <p className="text-[0.7rem] tracking-[0.2em] uppercase text-[#00e5ff] mb-3">// experience</p>
        <h2
          className="font-black text-4xl md:text-5xl tracking-tighter text-white leading-tight mb-12"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          Where I've<br />been.
        </h2>

        <div className="flex flex-col gap-6">
          {EXPERIENCE.map((exp) => (
            <div
              key={exp.company}
              className="relative border border-white/[0.07] rounded-xl bg-[#0d1117] p-8 hover:border-[#00e5ff]/20 transition-colors duration-200 overflow-hidden"
              style={{ borderLeftColor: exp.accentColor, borderLeftWidth: "4px" }}
            >
              <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
                <div>
                  <div
                    className="font-black text-xl text-white"
                    style={{ fontFamily: "'Syne', sans-serif" }}
                  >
                    {exp.company}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{exp.role}</div>
                </div>
                <span
                  className="text-[0.72rem] tracking-wide text-[#00e5ff] border border-[#00e5ff]/25 rounded-full px-3.5 py-1.5 whitespace-nowrap"
                >
                  {exp.period}
                </span>
              </div>

              <ul className="space-y-3 list-none p-0 m-0">
                {exp.points.map((pt, i) => (
                  <li key={i} className="flex gap-3 text-[0.85rem] text-gray-400 leading-relaxed">
                    <span className="text-[#00e5ff] text-xs mt-1 flex-shrink-0">→</span>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════
          CONTACT
      ══════════════════════════════════════ */}
      <section id="contact" className="max-w-5xl mx-auto px-6 md:px-16 py-28">
        <p className="text-[0.7rem] tracking-[0.2em] uppercase text-[#00e5ff] mb-3">// contact</p>
        <h2
          className="font-black text-4xl md:text-5xl tracking-tighter text-white leading-tight mb-12"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          Let's build<br />something great.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <p className="text-[0.9rem] text-gray-400 leading-[1.9]">
            I'm currently open to front-end roles and freelance opportunities.
            Whether you have a project in mind or just want to chat about tech,
            feel free to reach out.
          </p>

          <div className="flex flex-col gap-4">
            {[
              { icon: "📞", label: "PHONE",    value: "+92 0315 263 4643",   href: "tel:+923152634643"          },
              { icon: "✉️", label: "EMAIL",    value: "ar2062002@gmail.com", href: "mailto:ar2062002@gmail.com" },
              { icon: "📍", label: "LOCATION", value: "Karachi, Pakistan",   href: null                         },
            ].map(({ icon, label, value, href }) => {
              const shared = "flex items-center gap-4 p-5 border border-white/[0.07] rounded-xl bg-[#0d1117] hover:border-[#00e5ff]/40 transition-colors duration-200 no-underline text-[#e8eaf0]";
              const inner = (
                <>
                  <div className="w-10 h-10 rounded-xl bg-[#00e5ff]/[0.08] flex items-center justify-center text-lg flex-shrink-0">
                    {icon}
                  </div>
                  <div>
                    <div className="text-[0.65rem] tracking-widest text-gray-500 mb-0.5">{label}</div>
                    <div className="text-[0.85rem]">{value}</div>
                  </div>
                </>
              );
              return href ? (
                <a key={label} href={href} className={shared}>{inner}</a>
              ) : (
                <div key={label} className={shared}>{inner}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-white/[0.07] text-center py-10 text-xs text-gray-600">
        Designed &amp; built by{" "}
        <span className="text-[#00e5ff]">Ali Raza</span>{" "}
        · {new Date().getFullYear()}
      </footer>
    </div>
  );
}