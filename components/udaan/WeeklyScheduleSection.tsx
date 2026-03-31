"use client";
import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";
import React from "react";

const ease = [0.22, 1, 0.36, 1] as const;

const weeks = [
  {
    num: "01",
    week: "Week 1",
    title: "Problem Discovery",
    subtitle: "Structured Validation",
    description: "Define the right problem before building anything. Clarify users. Validate direction.",
    route: "/udaan/week-1",
  },
  {
    num: "02",
    week: "Week 2",
    title: "AI MVP Development",
    subtitle: "Functional Build",
    description: "Convert your concept into a working AI prototype using structured tools.",
    route: "/udaan/week-2",
  },
  {
    num: "03",
    week: "Week 3",
    title: "Validation & Testing",
    subtitle: "Evidence Before Scale",
    description: "Test with real users. Refine before expansion.",
    route: "/udaan/week-3",
  },
  {
    num: "04",
    week: "Week 4",
    title: "Pitch & Positioning",
    subtitle: "Structured Evaluation",
    description: "Prepare your narrative. Define traction. Enter the Founder Track.",
    route: "/udaan/week-4",
  },
];

export default function WeeklyScheduleSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [isMobile, setIsMobile] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  // Detect mobile screen
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Cycle through stats every 3 seconds on mobile
  useEffect(() => {
    if (!isMobile) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, [isMobile]);

  return (
    <section
      ref={ref}
      style={{
        background: "#f9f9fb",
        padding: "120px 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background decoration */}
      <div style={{
        position: "absolute",
        top: -120,
        right: -120,
        width: 480,
        height: 480,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div className="wrap" style={{ maxWidth: 1200 }}>

        {/* ── Section header ── */}
        <motion.div
          className="weekly-header-container"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease }}
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 48,
            alignItems: "flex-end",
            marginBottom: 72,
          }}
        >
          {/* Left — headline */}
          <div className="weekly-header-left">
            <div className="weekly-tag-line" style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 20,
            }}>
              <div style={{ width: 28, height: 1, background: "#6366f1" }} />
              <span className="weekly-tag-text" style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#6366f1",
                fontFamily: "var(--font-dm, 'DM Sans', sans-serif)",
              }}>
                The Transformation Path
              </span>
            </div>
            <h2 className="weekly-main-heading" style={{
              fontFamily: "var(--font-dm, 'DM Sans', sans-serif)",
              fontWeight: 800,
              fontSize: "clamp(36px, 4vw, 56px)",
              lineHeight: 1.05,
              letterSpacing: "-0.035em",
              color: "#0c0c14",
              margin: 0,
            }}>
              <span className="weekly-heading-line1">4 Weeks of</span>
              <br className="hidden md:block" />
              <br className="block md:hidden" />
              <span className="max-md:whitespace-nowrap" style={{
                background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                Measured Execution
              </span>
            </h2>
          </div>

          {/* Right — description + stats */}
          <div className="weekly-right-text" style={{ paddingBottom: 4 }}>
            <p style={{
              fontFamily: "var(--font-dm, 'DM Sans', sans-serif)",
              fontSize: 16,
              lineHeight: 1.75,
              color: "#5a5a72",
              marginBottom: 28,
            }}>
              A disciplined AI Startup build cycle designed to convert intent into execution.
            </p>
            <div style={{ display: "flex", gap: 36 }}>
              {[
                { val: "4", label: "Defined Phases" },
                { val: "4", label: "Deliverables" },
                { val: "Live", label: "Market Validation" },
              ].map((s) => (
                <div key={s.label}>
                  <div style={{
                    fontFamily: "'Nasalization', sans-serif",
                    fontSize: 24,
                    fontWeight: 700,
                    color: "#0c0c14",
                    letterSpacing: "-0.02em",
                    lineHeight: 1,
                  }}>{s.val}</div>
                  <div style={{
                    fontFamily: "var(--font-dm, 'DM Sans', sans-serif)",
                    fontSize: 11,
                    color: "#9ca3af",
                    fontWeight: 600,
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                    marginTop: 4,
                  }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── Week cards ── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 16,
          marginBottom: 20,
        }}>
          {weeks.map((w, i) => (
            <motion.div
              key={w.num}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.1, ease }}
            >
              <Link href={w.route} style={{ textDecoration: "none", display: "block", height: "100%" }}>
                <div
                  style={{
                    background: "#ffffff",
                    border: "1px solid #ebebf0",
                    borderRadius: 20,
                    padding: 28,
                    minHeight: 280,
                    display: "flex",
                    flexDirection: "column",
                    position: "relative",
                    overflow: "hidden",
                    transition: "box-shadow 0.25s ease, transform 0.25s ease, border-color 0.25s ease",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow = "0 16px 40px rgba(99,102,241,0.1)";
                    e.currentTarget.style.borderColor = "#c7c7f5";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.borderColor = "#ebebf0";
                  }}
                >
                  {/* Ghost number */}
                  <div style={{
                    position: "absolute",
                    top: -8,
                    right: 16,
                    fontFamily: "'Nasalization', sans-serif",
                    fontSize: 80,
                    fontWeight: 700,
                    color: "rgba(99,102,241,0.05)",
                    lineHeight: 1,
                    pointerEvents: "none",
                    userSelect: "none",
                  }}>
                    {w.num}
                  </div>

                  {/* Week chip */}
                  <div style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    marginBottom: 20,
                  }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#6366f1" }} />
                    <span style={{
                      fontFamily: "var(--font-dm, 'DM Sans', sans-serif)",
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "#6366f1",
                    }}>
                      {w.week}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 style={{
                    fontFamily: "var(--font-dm, 'DM Sans', sans-serif)",
                    fontSize: 20,
                    fontWeight: 800,
                    color: "#0c0c14",
                    letterSpacing: "-0.025em",
                    lineHeight: 1.2,
                    marginBottom: 6,
                  }}>
                    {w.title}
                  </h3>

                  {/* Subtitle */}
                  <div style={{
                    fontFamily: "var(--font-dm, 'DM Sans', sans-serif)",
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#b0b0c3",
                    marginBottom: 14,
                  }}>
                    {w.subtitle}
                  </div>

                  <div style={{ width: 32, height: 1, background: "#e5e5f0", marginBottom: 14 }} />

                  {/* Description */}
                  <p style={{
                    fontFamily: "var(--font-dm, 'DM Sans', sans-serif)",
                    fontSize: 13.5,
                    lineHeight: 1.65,
                    color: "#6b7280",
                    flexGrow: 1,
                    marginBottom: 20,
                  }}>
                    {w.description}
                  </p>

                  {/* Arrow link */}
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    fontFamily: "var(--font-dm, 'DM Sans', sans-serif)",
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#6366f1",
                    letterSpacing: "0.02em",
                    marginTop: "auto",
                    whiteSpace: "nowrap",
                  }}>
                    View {w.week}
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2.5 6h7M6.5 3l3 3-3 3" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* ── Bottom architecture strip ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.55, ease }}
          style={{
            background: "#0c0c14",
            borderRadius: 20,
            padding: isMobile ? "24px 20px" : "36px 48px",
            display: isMobile ? "flex" : "grid",
            flexDirection: isMobile ? "column" : undefined,
            gridTemplateColumns: isMobile ? undefined : "1fr 1px 1fr 1px 1fr 1px 1fr 1px 2fr",
            alignItems: "center",
            gap: isMobile ? "20px" : undefined,
            overflow: "hidden",
            position: "relative",
          }}
        >
          <div style={{
            position: "absolute",
            top: -60,
            left: "40%",
            width: 320,
            height: 200,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)",
            pointerEvents: "none",
          }} />

          {/* Row 1: Animation Block (4 cycling stats) - Full width on mobile */}
          {isMobile ? (
            <div style={{ 
              width: "100%", 
              display: "flex", 
              flexDirection: "column", 
              alignItems: "center",
              minHeight: "140px",
              position: "relative",
            }}>
              <AnimatePresence mode="wait">
                {(() => {
                  const stats = [
                    { val: "4", label: "Defined Phases", sub: "Structured weekly progression" },
                    { val: "4", label: "Tangible Deliverables", sub: "One measurable output per week" },
                    { val: "Live", label: "Market Validation", sub: "Real user feedback before scale" },
                    { val: "Founder", label: "Positioning Path", sub: "Pitch, traction, evaluation" },
                  ];
                  const item = stats[activeIndex];
                  return (
                    <motion.div
                      key={activeIndex}
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      style={{ 
                        padding: "20px 0",
                        textAlign: "center",
                        width: "100%",
                      }}
                    >
                      <div style={{
                        fontFamily: "'Nasalization', sans-serif",
                        fontSize: 32,
                        fontWeight: 700,
                        color: "#ffffff",
                        letterSpacing: "-0.02em",
                        lineHeight: 1,
                        marginBottom: 10,
                      }}>
                        {item.val}
                      </div>
                      <div style={{
                        fontFamily: "var(--font-dm, 'DM Sans', sans-serif)",
                        fontSize: 14,
                        fontWeight: 700,
                        color: "#ffffff",
                        marginBottom: 6,
                      }}>
                        {item.label}
                      </div>
                      <div style={{
                        fontFamily: "var(--font-dm, 'DM Sans', sans-serif)",
                        fontSize: 11,
                        color: "rgba(255,255,255,0.5)",
                        lineHeight: 1.5,
                      }}>
                        {item.sub}
                      </div>
                    </motion.div>
                  );
                })()}
              </AnimatePresence>
            </div>
          ) : (
            [
              { val: "4", label: "Defined Phases", sub: "Structured weekly progression" },
              { val: "4", label: "Tangible Deliverables", sub: "One measurable output per week" },
              { val: "Live", label: "Market Validation", sub: "Real user feedback before scale" },
              { val: "Founder", label: "Positioning Path", sub: "Pitch, traction, evaluation" },
            ].flatMap((item, i) => {
              const cell = (
                <div key={item.label} style={{ padding: "0 32px" }}>
                  <div style={{
                    fontFamily: "'Nasalization', sans-serif",
                    fontSize: 28,
                    fontWeight: 700,
                    color: "#ffffff",
                    letterSpacing: "-0.02em",
                    lineHeight: 1,
                    marginBottom: 6,
                  }}>
                    {item.val}
                  </div>
                  <div style={{
                    fontFamily: "var(--font-dm, 'DM Sans', sans-serif)",
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#ffffff",
                    marginBottom: 3,
                  }}>
                    {item.label}
                  </div>
                  <div style={{
                    fontFamily: "var(--font-dm, 'DM Sans', sans-serif)",
                    fontSize: 11,
                    color: "rgba(255,255,255,0.4)",
                    lineHeight: 1.4,
                  }}>
                    {item.sub}
                  </div>
                </div>
              );
              return i < 3
                ? [cell, <div key={`sep-${i}`} style={{ width: 1, height: 56, background: "rgba(255,255,255,0.08)" }} />]
                : [cell];
            })
          )}

          {/* Separator before closing text (desktop only) */}
          {!isMobile && <div key="sep-end" style={{ width: 1, height: 56, background: "rgba(255,255,255,0.08)" }} />}

          {/* Row 2: Static Text Block - Bottom with proper spacing on mobile */}
          <div key="closing" style={{ 
            padding: isMobile ? "20px 0 0 0" : "0 32px",
            borderTop: isMobile ? "1px solid rgba(255,255,255,0.08)" : "none",
            width: isMobile ? "100%" : "auto",
            textAlign: isMobile ? "center" : "left",
          }}>
            <p style={{
              fontFamily: "var(--font-dm, 'DM Sans', sans-serif)",
              fontSize: isMobile ? 12 : 13,
              color: "rgba(255,255,255,0.55)",
              lineHeight: isMobile ? 1.7 : 1.65,
              margin: 0,
            }}>
              {isMobile ? (
                <>
                  Each week ends<br />
                  with visible progress.<br />
                  <strong style={{ color: "rgba(255,255,255,0.9)", fontWeight: 700 }}>No passive participation.</strong>
                </>
              ) : (
                <>
                  Each week ends with visible progress.<br />
                  <strong style={{ color: "rgba(255,255,255,0.9)", fontWeight: 700 }}>No passive participation.</strong>
                </>
              )}
            </p>
          </div>
        </motion.div>

      </div>

      {/* Mobile CSS */}
      <style jsx>{`
        @media (max-width: 768px) {
          /* Section padding reduction */
          section {
            padding: 60px 0 !important;
          }

          /* Header - hide right side (description + stats) */
          .weekly-header-container {
            grid-template-columns: 1fr !important;
            gap: 0 !important;
            margin-bottom: 40px !important;
          }

          .weekly-right-text {
            display: none !important;
          }

          /* Header left - "The Transformation Path" on one line */
          .weekly-tag-line {
            margin-bottom: 16px !important;
          }

          .weekly-tag-text {
            font-size: 9px !important;
            white-space: nowrap !important;
          }

          /* Main heading - smaller font for mobile */
          .weekly-main-heading {
            font-size: 32px !important;
            line-height: 1.2 !important;
            letter-spacing: -0.025em !important;
          }

          /* Week cards - 2x2 grid layout */
          .wrap > div:nth-child(2) {
            grid-template-columns: 1fr 1fr !important;
            gap: 12px !important;
            margin-bottom: 16px !important;
            align-items: stretch !important;
          }

          /* Equal height cards */
          .wrap > div:nth-child(2) > div {
            height: 100% !important;
            display: flex !important;
          }

          .wrap > div:nth-child(2) > div > a {
            height: 100% !important;
            display: flex !important;
            flex: 1 !important;
          }

          .wrap > div:nth-child(2) > div > a > div {
            padding: 20px !important;
            min-height: 0 !important;
            height: 100% !important;
            display: flex !important;
            flex-direction: column !important;
            flex: 1 !important;
          }

          /* Scale down typography */
          .wrap > div:nth-child(2) h3 {
            font-size: 16px !important;
            margin-bottom: 4px !important;
          }

          .wrap > div:nth-child(2) p {
            font-size: 12px !important;
            line-height: 1.5 !important;
            margin-bottom: 16px !important;
            flex-grow: 1 !important;
            display: -webkit-box !important;
            -webkit-line-clamp: 3 !important;
            -webkit-box-orient: vertical !important;
            overflow: hidden !important;
          }

          /* Push button to bottom and prevent wrapping */
          .wrap > div:nth-child(2) > div > a > div > div:last-child {
            margin-top: auto !important;
            font-size: 11px !important;
            white-space: nowrap !important;
          }

          /* Bottom banner - compact mobile layout */
          .wrap > div:last-child {
            padding: 24px 20px !important;
            display: flex !important;
            flex-direction: column !important;
            gap: 16px !important;
          }

          .wrap > div:last-child > div:not(:first-child):not(:last-child) {
            display: none !important;
          }

          .wrap > div:last-child > div:last-child {
            padding: 16px 0 0 0 !important;
            border-top: 1px solid rgba(255, 255, 255, 0.1) !important;
          }
        }
      `}</style>
    </section>
  );
}
