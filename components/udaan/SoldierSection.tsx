"use client";
import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import SoldierIntroCardsSlider from "./SoldierIntroCardsSlider";
import SoldierTransitionSlider from "./SoldierTransitionSlider";
import SoldierProgressStepsSlider from "./SoldierProgressStepsSlider";

const ease = [0.22, 1, 0.36, 1] as const;

const grad = {
  background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
  WebkitBackgroundClip: "text" as const,
  WebkitTextFillColor: "transparent" as const,
  backgroundClip: "text" as const,
};

const gradBg = "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)";

export default function SoldierSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [isMobile, setIsMobile] = useState(false);
  const [activeProgressIndex, setActiveProgressIndex] = useState(0);

  // Detect mobile screen
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Cycle through progress cards every 3 seconds on mobile
  useEffect(() => {
    if (!isMobile) return;
    const interval = setInterval(() => {
      setActiveProgressIndex((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, [isMobile]);

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 30 },
    animate: inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 },
    transition: { duration: 0.6, delay, ease },
  });

  return (
    <section ref={ref} style={{ background: "#fff", paddingTop: 0, paddingBottom: 100 }}>

      {/* ── FULL-BLEED HERO BAND ── */}
      <motion.div
        {...fadeUp(0)}
        style={{
          background: "#0c0c14",
          position: "relative",
          overflow: "hidden",
          marginBottom: 48,
        }}
      >
        {/* Huge ghost text watermark */}
        <div style={{
          position: "absolute", right: -20, top: "50%", transform: "translateY(-50%)",
          fontFamily: "Nasalization, sans-serif",
          fontSize: "clamp(120px, 20vw, 260px)",
          fontWeight: 700,
          color: "rgba(255,255,255,0.028)",
          lineHeight: 1,
          userSelect: "none",
          pointerEvents: "none",
          letterSpacing: "-0.04em",
          whiteSpace: "nowrap",
        }}>SOLDIER</div>

        {/* Subtle gradient orb */}
        <div style={{
          position: "absolute", left: "30%", top: "-60px",
          width: 400, height: 400,
          background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        <div className="wrap" style={{ paddingTop: 72, paddingBottom: 72 }}>
          <div className="flex max-md:flex-col max-md:items-center max-md:justify-center max-md:gap-6 md:grid" style={{
            gridTemplateColumns: "auto 1fr auto",
            gap: "0 56px",
            alignItems: "center",
          }}>
            {/* Badge */}
            <div className="hero-logo-wrapper" style={{ position: "relative", zIndex: 50, minHeight: 128, minWidth: 128, display: "flex", justifyContent: "center" }}>
              <div style={{
                position: "absolute", inset: -12,
                background: "radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)",
                borderRadius: "50%",
              }} />
              <img
                className="hero-logo-img"
                src="/images/dagbadges/DAG%20SOLDIER.svg"
                alt="DAG Soldier Badge"
                style={{ objectFit: "contain", position: "relative", zIndex: 1, filter: "drop-shadow(0 8px 32px rgba(99,102,241,0.35))" }}
              />
            </div>

            {/* Headline */}
            <div className="max-md:text-center max-md:flex max-md:flex-col max-md:items-center">
              <div className="soldier-hero-tag" style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                background: "rgba(99,102,241,0.15)",
                border: "1px solid rgba(99,102,241,0.3)",
                borderRadius: 100,
                padding: "6px 16px",
                marginBottom: 20,
              }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: gradBg }} />
                <span className="whitespace-nowrap" style={{
                  fontFamily: "Nasalization, sans-serif",
                  fontSize: 11, fontWeight: 700,
                  letterSpacing: "0.14em", textTransform: "uppercase" as const,
                  color: "#a5b4fc",
                }}>Foundation Rank · DAG Army</span>
              </div>
              <h2 className="soldier-hero-title" style={{
                fontFamily: "DM Sans, sans-serif",
                fontWeight: 800,
                fontSize: "clamp(36px, 4vw, 60px)",
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                color: "#fff",
                marginBottom: 16,
              }}>
                <span className="hidden md:inline">Soldier: The Learner<br /></span>
                <span className="block md:hidden">Soldier: The Learner</span>
                <span className="block" style={grad}>in Formation</span>
              </h2>
              <p style={{
                fontSize: 16, fontWeight: 500, color: "#9494aa", letterSpacing: "0.01em", marginBottom: 0,
              }}>
                The Entry Rank Inside DAG Army
              </p>
            </div>

            {/* Right stat block */}
            <div className="hide-hero-stats-mobile md:flex" style={{
              borderLeft: "1px solid rgba(255,255,255,0.08)",
              paddingLeft: 48,
              flexDirection: "column" as const,
              gap: 24,
            }}>
              {[
                { val: "4", label: "Core modules" },
                { val: "01", label: "Rank level" },
                { val: "→ LT", label: "Advances to" },
              ].map((s) => (
                <div key={s.label}>
                  <div style={{
                    fontFamily: "Nasalization, sans-serif",
                    fontSize: 28, fontWeight: 700,
                    ...grad, lineHeight: 1, marginBottom: 4,
                  }}>{s.val}</div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: "#5a5a72", textTransform: "uppercase" as const, letterSpacing: "0.1em" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── BENTO GRID ── */}
      <div className="wrap">
        {/* Mobile Intro Cards Slider */}
        <div className="soldier-intro-slider block md:hidden" style={{ marginBottom: 16 }}>
          <SoldierIntroCardsSlider />
        </div>

        <div className="soldier-bento-grid" style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gridTemplateRows: "auto auto",
          gap: 16,
        }}>

          {/* A: Identity — spans 2 cols */}
          <motion.div
            {...fadeUp(0.1)}
            className="soldier-card-a max-md:hidden hidden md:flex"
            style={{
              gridColumn: "1 / 3",
              background: "#f8f8fb",
              borderRadius: 20,
              padding: "40px 44px",
              flexDirection: "column" as const,
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{
                fontSize: 11, fontWeight: 700, letterSpacing: "0.12em",
                textTransform: "uppercase" as const, color: "#9494aa", marginBottom: 20,
              }}>What Is a Soldier</div>
              <p style={{ fontSize: 16, lineHeight: 1.85, color: "#5a5a72", marginBottom: 20 }}>
                A <strong style={{ color: "#0c0c14" }}>Soldier</strong> is the structured entry rank inside the{" "}
                <strong style={{ color: "#0c0c14" }}>DAG Army AI Startup Ecosystem.</strong> It is a deliberate
                starting point within a disciplined{" "}
                <strong style={{ color: "#0c0c14" }}>AI Learning Track.</strong>
              </p>
              <p style={{ fontSize: 17, lineHeight: 1.75, fontWeight: 700, color: "#0c0c14", marginBottom: 20 }}>
                This phase builds <span style={grad}>preparation.</span> It does not represent completion.
              </p>
              <p style={{ fontSize: 15, lineHeight: 1.85, color: "#5a5a72", marginBottom: 0 }}>
                The Soldier stage exists to create the foundation required for long-term{" "}
                <strong style={{ color: "#0c0c14" }}>AI Entrepreneurship.</strong> It transforms interest into
                capability and capability into direction.
              </p>
            </div>
          </motion.div>

            {/* B: Mindset shift — 1 col, light */}
            <motion.div
              {...fadeUp(0.15)}
              className="soldier-card-b max-md:hidden hidden md:flex"
              style={{
                gridColumn: "3 / 4",
                background: "linear-gradient(145deg, #f0f0ff 0%, #eae8ff 100%)",
                border: "1px solid rgba(99,102,241,0.15)",
                borderRadius: 20,
                padding: "40px 36px",
                position: "relative",
                overflow: "hidden",
                flexDirection: "column" as const,
                justifyContent: "space-between",
                gap: 24,
              }}
            >
              <div style={{
                position: "absolute", right: -8, bottom: -8,
                fontFamily: "Nasalization, sans-serif", fontSize: 96, fontWeight: 700,
                color: "rgba(99,102,241,0.06)", lineHeight: 1,
                userSelect: "none", pointerEvents: "none",
              }}>AI</div>
              <div>
                <div style={{
                  fontSize: 11, fontWeight: 700, letterSpacing: "0.12em",
                  textTransform: "uppercase" as const, color: "#9494aa", marginBottom: 20,
                }}>From Tool Usage to Real Value</div>
                <p style={{ fontSize: 15, lineHeight: 1.8, color: "#5a5a72", marginBottom: 0 }}>
                  AI adoption is expanding rapidly.But adoption alone does not create distinction.
                </p>
              </div>
              <div style={{ borderTop: "1px solid rgba(99,102,241,0.15)", paddingTop: 24 }}>
                <p style={{ fontSize: 18, fontWeight: 800, color: "#0c0c14", marginBottom: 12, lineHeight: 1.45 }}>
                  Using AI makes you current.
                </p>
                <p style={{ fontSize: 18, fontWeight: 800, marginBottom: 0, lineHeight: 1.45, ...grad }}>
                  Building with AI makes you relevant.
                </p>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                {["AI Tools", "Real Value"].map((tag) => (
                  <div key={tag} style={{
                    background: "#fff",
                    border: "1px solid rgba(99,102,241,0.2)",
                    borderRadius: 100,
                    padding: "6px 14px",
                    fontSize: 12, fontWeight: 700,
                    color: "#6366f1",
                  }}>{tag}</div>
                ))}
              </div>
            </motion.div>

          {/* C: Skills list — 1 col */}
          <motion.div
            {...fadeUp(0.2)}
            className="soldier-card-c"
            style={{
              gridColumn: "1 / 2",
              background: "#fff",
              border: "1px solid rgba(12,12,20,0.09)",
              borderRadius: 20,
              padding: "36px 36px",
            }}
          >
            <div style={{
              fontSize: 11, fontWeight: 700, letterSpacing: "0.12em",
              textTransform: "uppercase" as const, color: "#9494aa", marginBottom: 24,
            }}>What the Soldier Phase Builds</div>
            {[
              { num: "01", label: "Core AI Foundations" },
              { num: "02", label: "Practical AI Skill Development" },
              { num: "03", label: "AI Tool Ecosystem Mastery" },
              { num: "04", label: "Automation & Opportunity Identification" },
            ].map((item, i) => (
              <div key={item.num} style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "14px 0",
                borderBottom: i < 3 ? "1px solid rgba(12,12,20,0.07)" : "none",
              }}>
                <span style={{
                  fontFamily: "Nasalization, sans-serif",
                  fontSize: 11, fontWeight: 700,
                  color: "#c4c4d4", minWidth: 24,
                }}>{item.num}</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: "#0c0c14" }}>{item.label}</span>
              </div>
            ))}
            <div style={{ marginTop: 24, paddingTop: 20, borderTop: "1px solid rgba(12,12,20,0.07)" }}>
              <p style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.7, color: "#0c0c14", marginBottom: 0 }}>
                Your foundation becomes your <span style={grad}>strength.</span><br />
                Your learning becomes your <span style={grad}>advantage.</span>
              </p>
            </div>
          </motion.div>

          {/* D: Skill-to-startup transition — spans 2 cols */}
          <motion.div
            {...fadeUp(0.25)}
            className="soldier-card-d"
            style={{
              gridColumn: "2 / 4",
              borderRadius: 20,
              overflow: "hidden",
              border: "1px solid rgba(12,12,20,0.09)",
              display: "flex",
              flexDirection: "column" as const,
            }}
          >
            <div className="soldier-transition-header" style={{
              padding: "24px 36px",
              borderBottom: "1px solid rgba(12,12,20,0.07)",
              background: "#fff",
            }}>
              <div style={{
                fontSize: 11, fontWeight: 700, letterSpacing: "0.12em",
                textTransform: "uppercase" as const, color: "#9494aa",
              }}>The Skill-to-Startup Transition</div>
            </div>
            
            {/* Mobile Transition Slider */}
            <div className="soldier-transition-slider block md:hidden" style={{ padding: "16px 0" }}>
              <SoldierTransitionSlider />
            </div>

            <div className="soldier-transition-cards hidden md:grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", flex: 1 }}>
              {/* Old Q */}
                <div style={{
                  padding: "40px 36px",
                  borderRight: "1px solid rgba(12,12,20,0.07)",
                  background: "#fff",
                  display: "flex",
                  flexDirection: "column" as const,
                  justifyContent: "space-between",
                  gap: 24,
                }}>
                  <div style={{
                    display: "inline-flex", alignItems: "center", gap: 8,
                    background: "rgba(12,12,20,0.05)",
                    borderRadius: 6, padding: "4px 12px",
                    width: "fit-content",
                  }}>
                    <span style={{
                      fontSize: 10, fontWeight: 700, letterSpacing: "0.12em",
                      textTransform: "uppercase" as const, color: "#9494aa",
                    }}>Old Question</span>
                  </div>
                  <p style={{ fontSize: 22, lineHeight: 1.5, color: "#b0b0c0", fontWeight: 500, marginBottom: 0 }}>
                    How do I apply AI inside a company?
                  </p>
                  <p style={{ fontSize: 13, lineHeight: 1.7, color: "#c4c4d4", marginBottom: 0 }}>
                    The old model focused on AI as a tool to enhance existing company workflows — a support function, not a foundation for building.
                  </p>
                </div>
                {/* New Q */}
                <div style={{
                  padding: "40px 36px",
                  background: "linear-gradient(135deg, rgba(99,102,241,0.06) 0%, rgba(139,92,246,0.08) 100%)",
                  display: "flex",
                  flexDirection: "column" as const,
                  justifyContent: "space-between",
                  gap: 24,
                }}>
                  <div style={{
                    display: "inline-flex", alignItems: "center", gap: 8,
                    background: "rgba(99,102,241,0.12)",
                    borderRadius: 6, padding: "4px 12px",
                    width: "fit-content",
                  }}>
                    <div style={{ width: 5, height: 5, borderRadius: "50%", background: gradBg }} />
                    <span style={{
                      fontSize: 10, fontWeight: 700, letterSpacing: "0.12em",
                      textTransform: "uppercase" as const, color: "#6366f1",
                    }}>New Question</span>
                  </div>
                  <p style={{ fontSize: 22, lineHeight: 1.5, fontWeight: 800, marginBottom: 0, ...grad }}>
                    What real problem can I solve with AI?
                  </p>
                  <p style={{ fontSize: 13, lineHeight: 1.7, color: "#5a5a72", marginBottom: 0 }}>
                    The Soldier mindset is builder-first. You are not here to enhance someone else's system. You are here to build your own.
                  </p>
                </div>
            </div>
          </motion.div>

        </div>

          {/* ── BOTTOM FULL-WIDTH MANIFESTO STRIP — light ── */}
          <motion.div
            {...fadeUp(0.35)}
            className="soldier-progress-strip"
            style={{
              marginTop: 16,
              background: "#fff",
              border: "1px solid rgba(12,12,20,0.09)",
              borderRadius: 20,
              padding: isMobile ? "32px 24px" : "40px 44px",
              position: "relative",
              display: "flex",
              flexDirection: "column" as const,
              justifyContent: "center",
              alignItems: isMobile ? "center" : "flex-start",
              overflow: "hidden",
            }}
          >
            {/* Ghost watermark */}
            <div className="soldier-progress-watermark" style={{
              position: "absolute", right: 0, top: "50%", transform: "translateY(-50%)",
              fontFamily: "Nasalization, sans-serif",
              fontSize: "clamp(80px, 12vw, 160px)",
              fontWeight: 700,
              color: "rgba(99,102,241,0.04)", lineHeight: 1,
              userSelect: "none", pointerEvents: "none", letterSpacing: "-0.04em",
            }}>PROGRESS</div>

            {/* Top Block: Static Text - Centered on mobile */}
            <div style={{ 
              textAlign: isMobile ? "center" : "left",
              width: "100%",
              marginBottom: isMobile ? 28 : 32,
            }}>
              <div style={{
                fontSize: 11, fontWeight: 700, letterSpacing: "0.12em",
                textTransform: "uppercase" as const, color: "#9494aa", marginBottom: 16,
              }}>Progress Over Comfort</div>

              <p style={{ fontSize: isMobile ? 16 : 18, fontWeight: 800, color: "#0c0c14", lineHeight: 1.5, marginBottom: 0 }}>
                Inside this ecosystem, comfort is not rewarded.{" "}
                <span style={grad}>Progress is.</span>
              </p>
            </div>

            {/* Bottom Block: Animated Phase Cards */}
            {isMobile ? (
              <div style={{ 
                width: "100%", 
                display: "flex", 
                flexDirection: "column", 
                alignItems: "center",
                minHeight: "160px",
                position: "relative",
              }}>
                <AnimatePresence mode="wait">
                  {(() => {
                    const phases = [
                      { num: "01", label: "Learn the system", desc: "Understand the DAG ecosystem" },
                      { num: "02", label: "Build foundations", desc: "Core AI skills and mindset" },
                      { num: "03", label: "Prepare for execution", desc: "Ready to move to action" },
                      { num: "04", label: "Advance to Lieutenant", desc: "Earn your execution rank" },
                    ];
                    const item = phases[activeProgressIndex];
                    return (
                      <motion.div
                        key={activeProgressIndex}
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        style={{
                          background: "linear-gradient(145deg, #f8f8fb 0%, #f2f2fa 100%)",
                          border: "1px solid rgba(99,102,241,0.12)",
                          borderRadius: 14,
                          padding: "24px 28px",
                          textAlign: "center",
                          width: "100%",
                          maxWidth: "320px",
                        }}
                      >
                        <div style={{
                          fontFamily: "Nasalization, sans-serif",
                          fontSize: 16, fontWeight: 700,
                          ...grad, marginBottom: 12,
                        }}>{item.num}</div>
                        <div style={{ fontSize: 16, fontWeight: 800, color: "#0c0c14", lineHeight: 1.3, marginBottom: 8 }}>{item.label}</div>
                        <div style={{ fontSize: 13, fontWeight: 400, color: "#9494aa", lineHeight: 1.5 }}>{item.desc}</div>
                      </motion.div>
                    );
                  })()}
                </AnimatePresence>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 12, width: "100%" }}>
                {[
                  { num: "01", label: "Learn the system", desc: "Understand the DAG ecosystem" },
                  { num: "02", label: "Build foundations", desc: "Core AI skills and mindset" },
                  { num: "03", label: "Prepare for execution", desc: "Ready to move to action" },
                  { num: "04", label: "Advance to Lieutenant", desc: "Earn your execution rank" },
                ].map((item) => (
                  <div key={item.num} style={{
                    background: "linear-gradient(145deg, #f8f8fb 0%, #f2f2fa 100%)",
                    border: "1px solid rgba(99,102,241,0.12)",
                    borderRadius: 14,
                    padding: "20px 20px 22px",
                  }}>
                    <div style={{
                      fontFamily: "Nasalization, sans-serif",
                      fontSize: 13, fontWeight: 700,
                      ...grad, marginBottom: 10,
                    }}>{item.num}</div>
                    <div style={{ fontSize: 14, fontWeight: 800, color: "#0c0c14", lineHeight: 1.3, marginBottom: 6 }}>{item.label}</div>
                    <div style={{ fontSize: 12, fontWeight: 400, color: "#9494aa", lineHeight: 1.5 }}>{item.desc}</div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

        {/* ── CLOSING LINE ── */}
        <motion.div
          {...fadeUp(0.4)}
          className="soldier-closing-banner"
          style={{
            marginTop: 16,
            borderRadius: 20,
            background: "linear-gradient(135deg, rgba(99,102,241,0.06) 0%, rgba(139,92,246,0.06) 100%)",
            border: "1px solid rgba(99,102,241,0.15)",
            padding: "32px 56px",
            textAlign: "center" as const,
          }}
        >
          <p style={{ fontSize: 18, fontWeight: 800, color: "#0c0c14", marginBottom: 0 }}>
            Being a Soldier is <strong>preparation.</strong>{" "}
            Your direction is <span style={grad}>forward.</span>
          </p>
        </motion.div>

      </div>

      {/* Mobile CSS */}
      <style jsx>{`
        /* Desktop: Hide sliders */
        @media (min-width: 769px) {
          .soldier-intro-slider,
          .soldier-transition-slider {
            display: none !important;
            visibility: hidden !important;
            height: 0 !important;
            overflow: hidden !important;
          }
        }

        @media (max-width: 768px) {
          /* TASK 1: Hero Section Alignment & Cleanup */
          
          /* Hero section padding */
          section > div:first-child {
            margin-bottom: 32px !important;
          }

          section > div:first-child .wrap {
            padding-top: 48px !important;
            padding-bottom: 48px !important;
          }

          /* Hero layout now handled by Tailwind flex classes */
          /* Removed grid-template-columns override since we're using flex on mobile */

          /* Hero title - reduce font size */
          .soldier-hero-title {
            font-size: clamp(32px, 8vw, 40px) !important;
            line-height: 1.2 !important;
            text-align: center !important;
          }

          /* Hero subtitle - center */
          .soldier-hero-title + p {
            text-align: center !important;
            font-size: 14px !important;
          }

          /* TASK 2: Bento Grid - Hide Desktop Cards */
          .soldier-bento-grid {
            display: block !important;
          }

          /* Hide desktop intro cards A and B on mobile - ULTRA AGGRESSIVE */
          section .soldier-bento-grid .soldier-card-a,
          section .soldier-bento-grid .soldier-card-b,
          section div.soldier-card-a,
          section div.soldier-card-b,
          .soldier-card-a,
          .soldier-card-b {
            display: none !important;
            visibility: hidden !important;
            height: 0 !important;
            width: 0 !important;
            max-height: 0 !important;
            max-width: 0 !important;
            overflow: hidden !important;
            opacity: 0 !important;
            pointer-events: none !important;
            position: absolute !important;
            left: -9999px !important;
            top: -9999px !important;
            z-index: -9999 !important;
            margin: 0 !important;
            padding: 0 !important;
            border: none !important;
          }

          /* TASK 3: What the Soldier Phase Builds - Full Width Static */
          .soldier-card-c {
            grid-column: 1 / -1 !important;
            padding: 28px 24px !important;
            margin: 0 16px 16px 16px !important;
            width: calc(100% - 32px) !important;
            display: flex !important;
            flex-direction: column !important;
          }

          .soldier-card-c > div:first-child {
            font-size: 10px !important;
            margin-bottom: 20px !important;
          }

          .soldier-card-c > div:nth-child(2) > div {
            padding: 12px 0 !important;
          }

          .soldier-card-c > div:nth-child(2) > div > span:first-child {
            font-size: 10px !important;
            min-width: 20px !important;
          }

          .soldier-card-c > div:nth-child(2) > div > span:last-child {
            font-size: 13px !important;
            line-height: 1.5 !important;
          }

          .soldier-card-c > div:last-child {
            margin-top: 20px !important;
            padding-top: 16px !important;
          }

          .soldier-card-c > div:last-child p {
            font-size: 13px !important;
            line-height: 1.6 !important;
          }

          /* TASK 4: Skill-to-Startup Transition */
          .soldier-card-d {
            grid-column: 1 / -1 !important;
            margin: 0 16px 16px 16px !important;
            width: calc(100% - 32px) !important;
          }

          /* Hide desktop transition cards on mobile */
          .soldier-transition-cards {
            display: none !important;
          }

          .soldier-transition-header {
            padding: 20px 24px !important;
          }

          .soldier-transition-header > div {
            font-size: 10px !important;
            text-align: center !important;
          }

          /* TASK 5: Progress Over Comfort & Bottom Banner */
          .soldier-progress-strip {
            margin: 16px 16px 0 16px !important;
            padding: 24px 20px !important;
            display: flex !important;
            flex-direction: column !important;
            gap: 20px !important;
            width: calc(100% - 32px) !important;
            box-sizing: border-box !important;
          }

          /* Hide ghost watermark on mobile */
          .soldier-progress-watermark {
            display: none !important;
          }


          /* Hide divider on mobile */
          .soldier-progress-divider {
            display: none !important;
          }

          /* Closing Banner */
          .soldier-closing-banner {
            margin: 16px 16px 0 16px !important;
            padding: 24px 16px !important;
            width: calc(100% - 32px) !important;
          }

          .soldier-closing-banner p {
            font-size: 16px !important;
            line-height: 1.5 !important;
          }
        }

        /* Mobile View */
        @media (max-width: 767px) {
          .hero-logo-wrapper {
            display: flex !important;
            justify-content: center !important;
            width: 100% !important;
            margin-bottom: 24px !important;
          }
          .hero-logo-img {
            display: block !important;
            width: 128px !important;
            height: 128px !important;
            visibility: visible !important;
            opacity: 1 !important;
            object-fit: contain !important;
            filter: drop-shadow(0 8px 32px rgba(99,102,241,0.35)) !important;
          }
          
          /* Force hide static cards on mobile */
          .soldier-card-a,
          .soldier-card-b {
            display: none !important;
            visibility: hidden !important;
            opacity: 0 !important;
            height: 0 !important;
            max-height: 0 !important;
            overflow: hidden !important;
          }
        }

        /* Desktop View */
        @media (min-width: 768px) {
          .hero-logo-img {
            width: 160px !important;
            height: 160px !important;
            object-fit: contain !important;
            filter: drop-shadow(0 8px 32px rgba(99,102,241,0.35)) !important;
          }
        }

        /* Hide hero stats on mobile */
        @media (max-width: 767px) {
          .hide-hero-stats-mobile {
            display: none !important;
            visibility: hidden !important;
            height: 0 !important;
            overflow: hidden !important;
          }
        }
      `}</style>
    </section>
  );
}
