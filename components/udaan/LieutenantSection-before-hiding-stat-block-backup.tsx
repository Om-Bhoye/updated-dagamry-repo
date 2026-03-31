"use client";
import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import LieutenantIntroCardsSlider from "./LieutenantIntroCardsSlider";

const ease = [0.22, 1, 0.36, 1] as const;

const grad = {
  background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
  WebkitBackgroundClip: "text" as const,
  WebkitTextFillColor: "transparent" as const,
  backgroundClip: "text" as const,
};

const gradBg = "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)";

// Gold gradient for Lieutenant (elevated rank)
const goldGrad = {
  background: "linear-gradient(135deg, #f59e0b 0%, #fbbf24 50%, #d97706 100%)",
  WebkitBackgroundClip: "text" as const,
  WebkitTextFillColor: "transparent" as const,
  backgroundClip: "text" as const,
};

export default function LieutenantSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [isMobile, setIsMobile] = useState(false);
  const [activePhaseIndex, setActivePhaseIndex] = useState(0);

  // Detect mobile screen
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Cycle through phase cards every 3 seconds on mobile
  useEffect(() => {
    if (!isMobile) return;
    const interval = setInterval(() => {
      setActivePhaseIndex((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, [isMobile]);

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 30 },
    animate: inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 },
    transition: { duration: 0.6, delay, ease },
  });

  return (
    <section ref={ref} style={{ background: "#f8f8fb", paddingTop: 0, paddingBottom: 100 }}>

      {/* ── FULL-BLEED HERO BAND ── */}
      <motion.div
        {...fadeUp(0)}
        style={{
          background: "linear-gradient(135deg, #0c0c14 0%, #12101e 60%, #0e0c1a 100%)",
          position: "relative",
          overflow: "hidden",
          marginBottom: 48,
        }}
      >
        {/* Ghost watermark */}
        <div style={{
          position: "absolute", right: -20, top: "50%", transform: "translateY(-50%)",
          fontFamily: "Nasalization, sans-serif",
          fontSize: "clamp(120px, 20vw, 260px)",
          fontWeight: 700,
          color: "rgba(255,255,255,0.028)",
          lineHeight: 1,
          userSelect: "none", pointerEvents: "none",
          letterSpacing: "-0.04em",
          whiteSpace: "nowrap",
        }}>LIEUTENANT</div>

        {/* Gold orb */}
        <div style={{
          position: "absolute", left: "35%", top: "-80px",
          width: 440, height: 440,
          background: "radial-gradient(circle, rgba(251,191,36,0.08) 0%, transparent 70%)",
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
                background: "radial-gradient(circle, rgba(251,191,36,0.2) 0%, transparent 70%)",
                borderRadius: "50%",
              }} />
              <img
                className="hero-logo-img"
                src="/images/dagbadges/DAG%20LIEUTENANT.svg"
                alt="DAG Lieutenant Badge"
                style={{ objectFit: "contain", position: "relative", zIndex: 1, filter: "drop-shadow(0 8px 32px rgba(251,191,36,0.3))" }}
              />
            </div>

            {/* Headline */}
            <div className="max-md:text-center max-md:flex max-md:flex-col max-md:items-center">
              <div className="lieutenant-hero-tag" style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                background: "rgba(251,191,36,0.12)",
                border: "1px solid rgba(251,191,36,0.25)",
                borderRadius: 100,
                padding: "6px 16px",
                marginBottom: 20,
              }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "linear-gradient(135deg, #f59e0b, #fbbf24)" }} />
                <span className="whitespace-nowrap" style={{
                  fontFamily: "Nasalization, sans-serif",
                  fontSize: 11, fontWeight: 700,
                  letterSpacing: "0.14em", textTransform: "uppercase" as const,
                  color: "#fbbf24",
                }}>Execution Rank · DAG Army</span>
              </div>
              <h2 className="lieutenant-hero-title" style={{
                fontFamily: "DM Sans, sans-serif",
                fontWeight: 800,
                fontSize: "clamp(36px, 4vw, 60px)",
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                color: "#fff",
                marginBottom: 16,
              }}>
                <span className="hidden md:inline">Lieutenant: The Builder<br /></span>
                <span className="block md:hidden text-3xl">Lieutenant: The Builder</span>
                <span className="block text-3xl" style={goldGrad}>Who Executes</span>
              </h2>
              <p style={{ fontSize: 16, fontWeight: 500, color: "#9494aa", marginBottom: 0 }}>
                The Rank That Is Earned
              </p>
            </div>

            {/* Right stat block */}
            <div className="lieutenant-hero-stats hidden md:flex" style={{
              borderLeft: "1px solid rgba(255,255,255,0.08)",
              paddingLeft: 48,
              display: "flex",
              flexDirection: "column" as const,
              gap: 24,
            }}>
              {[
                  { val: "6", label: "Capabilities" },
                  { val: "02", label: "Rank level" },
              ].map((s) => (
                <div key={s.label}>
                  <div style={{
                    fontFamily: "Nasalization, sans-serif",
                    fontSize: 28, fontWeight: 700,
                    ...goldGrad, lineHeight: 1, marginBottom: 4,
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
        <div className="lieutenant-intro-slider block md:hidden" style={{ marginBottom: 16 }}>
          <LieutenantIntroCardsSlider />
        </div>

        <div className="lieutenant-bento-grid" style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 16,
        }}>

          {/* A: Identity — spans 2 cols */}
          <motion.div
            {...fadeUp(0.1)}
            className="lieutenant-card-a max-md:hidden md:block"
            style={{
              gridColumn: "1 / 3",
              background: "#fff",
              borderRadius: 20,
              padding: "40px 44px",
            }}
          >
            <div style={{
              fontSize: 11, fontWeight: 700, letterSpacing: "0.12em",
              textTransform: "uppercase" as const, color: "#9494aa", marginBottom: 20,
            }}>What Is a Lieutenant</div>
            <p style={{ fontSize: 16, lineHeight: 1.85, color: "#5a5a72", marginBottom: 20 }}>
              A <strong style={{ color: "#0c0c14" }}>Lieutenant</strong> inside the DAG Army AI Startup Ecosystem is no
              longer in preparation. This is the rank of the{" "}
              <strong style={{ color: "#0c0c14" }}>AI Startup Builder.</strong>
            </p>
            <p style={{ fontSize: 17, lineHeight: 1.75, fontWeight: 700, color: "#0c0c14", marginBottom: 20 }}>
              Prestige does not come from talk. It <span style={grad}>comes from output.</span>
            </p>
            <div style={{ display: "flex", flexDirection: "column" as const, gap: 12 }}>
              {[
                "From learning tools to building systems.",
                "From prompts to products.",
                "From theory to traction.",
              ].map((line, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{
                    width: 24, height: 24, borderRadius: "50%",
                    background: "linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.15))",
                    border: "1px solid rgba(99,102,241,0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <span style={{ fontSize: 10, fontWeight: 700, ...grad }}>→</span>
                  </div>
                  <p style={{ fontSize: 15, fontWeight: 600, color: "#0c0c14", marginBottom: 0 }}>{line}</p>
                </div>
              ))}
            </div>
          </motion.div>

            {/* B: AI Economy — light card with bold statement design */}
            <motion.div
              {...fadeUp(0.15)}
              className="lieutenant-card-b max-md:hidden md:flex md:flex-col"
              style={{
                gridColumn: "3 / 4",
                background: "linear-gradient(145deg, #f0f0ff 0%, #eae8ff 100%)",
                border: "1px solid rgba(99,102,241,0.15)",
                borderRadius: 20,
                padding: "40px 36px",
                position: "relative",
                overflow: "hidden",
                justifyContent: "space-between",
                gap: 24,
              }}
            >
              <div style={{
                position: "absolute", right: -8, bottom: -8,
                fontFamily: "Nasalization, sans-serif", fontSize: 96, fontWeight: 700,
                color: "rgba(99,102,241,0.06)", lineHeight: 1,
                userSelect: "none", pointerEvents: "none",
              }}>LT</div>
              <div>
                <div style={{
                  fontSize: 11, fontWeight: 700, letterSpacing: "0.12em",
                  textTransform: "uppercase" as const, color: "#9494aa", marginBottom: 20,
                }}>Execution in the AI Economy</div>
                <p style={{ fontSize: 15, lineHeight: 1.8, color: "#5a5a72", marginBottom: 0 }}>
                  AI literacy is expanding. But literacy alone does not create market position.{" "}
                  <span style={grad}>Focused problem-solving does.</span>
                </p>
              </div>
              <div style={{ borderTop: "1px solid rgba(99,102,241,0.15)", paddingTop: 24 }}>
                <p style={{ fontSize: 18, fontWeight: 800, color: "#0c0c14", marginBottom: 12, lineHeight: 1.45 }}>
                  This is not experimentation for visibility.
                </p>
                <p style={{ fontSize: 18, fontWeight: 800, marginBottom: 0, lineHeight: 1.45, ...grad }}>
                  This is structured product execution.
                </p>
              </div>
              {/* Two stat pills */}
              <div style={{ display: "flex", gap: 10 }}>
                {["Builder Mindset", "Product Execution"].map((tag) => (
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

          {/* C: Execution capability list — 1 col */}
          <motion.div
            {...fadeUp(0.2)}
            className="lieutenant-card-c"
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
            }}>Execution Capability</div>
            {[
              { num: "01", label: "Build AI MVP" },
              { num: "02", label: "Create functional prototype" },
              { num: "03", label: "Validate with structured feedback" },
              { num: "04", label: "Conduct real market testing" },
              { num: "05", label: "Refine through iteration" },
              { num: "06", label: "Progress toward Founder Track" },
            ].map((item, i) => (
              <div key={item.num} style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "13px 0",
                borderBottom: i < 5 ? "1px solid rgba(12,12,20,0.07)" : "none",
              }}>
                <span style={{
                  fontFamily: "Nasalization, sans-serif",
                  fontSize: 11, fontWeight: 700,
                  color: "#c4c4d4", minWidth: 24,
                }}>{item.num}</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: "#0c0c14" }}>{item.label}</span>
              </div>
            ))}
            <div style={{ marginTop: 20, paddingTop: 18, borderTop: "1px solid rgba(12,12,20,0.07)" }}>
              <p style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.7, color: "#0c0c14", marginBottom: 0 }}>
                Your MVP becomes your <span style={grad}>proof.</span><br />
                Your traction becomes your <span style={grad}>signal.</span>
              </p>
            </div>
          </motion.div>

              {/* D: Builder to Leader — spans 2 cols, light mode */}
              <motion.div
                {...fadeUp(0.25)}
                className="lieutenant-card-d"
                style={{
                  gridColumn: "2 / 4",
                    borderRadius: 20,
                    overflow: "hidden",
                    background: "#fff",
                    border: "1px solid rgba(12,12,20,0.09)",
                    padding: isMobile ? "32px 24px" : "40px 44px",
                    position: "relative",
                    display: "flex",
                    flexDirection: "column" as const,
                    justifyContent: "center",
                    alignItems: isMobile ? "center" : "flex-start",
                }}
              >
                {/* Ghost watermark */}
                <div style={{
                  position: "absolute", right: -10, bottom: -20,
                  fontFamily: "Nasalization, sans-serif", fontSize: 110, fontWeight: 700,
                  color: "rgba(99,102,241,0.05)", lineHeight: 1,
                  userSelect: "none", pointerEvents: "none", letterSpacing: "-0.04em",
                }}>LEAD</div>

                {/* Top Block: Static Text - Centered on mobile */}
                <div style={{ 
                  textAlign: isMobile ? "center" : "left",
                  width: "100%",
                  marginBottom: isMobile ? 28 : 32,
                }}>
                  <div style={{
                    fontSize: 11, fontWeight: 700, letterSpacing: "0.12em",
                    textTransform: "uppercase" as const, color: "#9494aa", marginBottom: 16,
                  }}>From Builder to Leader</div>

                  <p style={{ fontSize: isMobile ? 16 : 18, fontWeight: 800, color: "#0c0c14", lineHeight: 1.5, marginBottom: 0 }}>
                    A Lieutenant does not wait for permission.{" "}
                    <span style={grad}>A Lieutenant advances the mission.</span>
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
                          { num: "01", label: "Support Soldiers", desc: "Mentor and guide incoming members" },
                          { num: "02", label: "Refine prototypes", desc: "Iterate on your AI product build" },
                          { num: "03", label: "Prepare for Demo Day", desc: "Structure your pitch and traction" },
                          { num: "04", label: "Build toward scale", desc: "Position your startup for growth" },
                        ];
                        const item = phases[activePhaseIndex];
                        return (
                          <motion.div
                            key={activePhaseIndex}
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
                      { num: "01", label: "Support Soldiers", desc: "Mentor and guide incoming members" },
                      { num: "02", label: "Refine prototypes", desc: "Iterate on your AI product build" },
                      { num: "03", label: "Prepare for Demo Day", desc: "Structure your pitch and traction" },
                      { num: "04", label: "Build toward scale", desc: "Position your startup for growth" },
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

        </div>

        {/* ── BOTTOM MANIFESTO — light (DESKTOP) ── */}
        <motion.div
          {...fadeUp(0.35)}
          className="max-md:hidden md:grid"
          style={{
            marginTop: 16,
            background: "#fff",
            border: "1px solid rgba(12,12,20,0.09)",
            borderRadius: 20,
            padding: "52px 56px",
            gridTemplateColumns: "1fr 1px 1fr",
            gap: "0 56px",
            alignItems: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div style={{
            position: "absolute", right: 0, top: "50%", transform: "translateY(-50%)",
            fontFamily: "Nasalization, sans-serif",
            fontSize: "clamp(80px, 12vw, 160px)",
            fontWeight: 700,
            color: "rgba(99,102,241,0.04)", lineHeight: 1,
            userSelect: "none", pointerEvents: "none", letterSpacing: "-0.04em",
          }}>EXECUTE</div>

          {/* Left: closing manifesto */}
          <div>
            <div style={{
              fontSize: 11, fontWeight: 700, letterSpacing: "0.14em",
              textTransform: "uppercase" as const, color: "#9494aa", marginBottom: 16,
            }}>The Bottom Line</div>
            <p style={{ fontSize: 26, fontWeight: 800, lineHeight: 1.35, color: "#0c0c14", marginBottom: 0 }}>
              Being a Soldier is preparation.<br />
              Becoming a Lieutenant is{" "}
              <span style={grad}>evolution.</span>
            </p>
          </div>

          {/* Divider */}
          <div style={{ width: 1, background: "rgba(12,12,20,0.08)", alignSelf: "stretch" }} />

          {/* Right: rank spec table */}
          <div style={{ paddingLeft: 8 }}>
            <div style={{
              fontSize: 11, fontWeight: 700, letterSpacing: "0.14em",
              textTransform: "uppercase" as const, color: "#9494aa", marginBottom: 20,
            }}>Rank Specification</div>
            <div style={{ display: "flex", flexDirection: "column" as const, gap: 0 }}>
              {[
                { label: "Rank Type", value: "Execution" },
                { label: "Entry via", value: "Shipped work" },
                { label: "Output", value: "AI MVP + Traction" },
              ].map((row, i) => (
                <div key={row.label} style={{
                  display: "flex",
                  justifyContent: "space-between" as const,
                  alignItems: "center",
                  padding: "16px 0",
                  borderBottom: i < 2 ? "1px solid rgba(12,12,20,0.07)" : "none",
                }}>
                  <span style={{ fontSize: 13, color: "#9494aa", fontWeight: 600 }}>{row.label}</span>
                  <span style={{ fontSize: 14, color: "#0c0c14", fontWeight: 700 }}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── BOTTOM MANIFESTO — MOBILE ONLY ── */}
        <motion.div
          {...fadeUp(0.35)}
          className="flex flex-col w-full md:hidden"
          style={{
            marginTop: 16,
            background: "#fff",
            border: "1px solid rgba(12,12,20,0.09)",
            borderRadius: 20,
            padding: "24px",
          }}
        >
          {/* Top Heading */}
          <div style={{ marginBottom: 32 }}>
            <span className="text-xs uppercase text-gray-400 font-semibold tracking-wider mb-2 block" style={{
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: "#9494aa",
              marginBottom: 16,
            }}>The Bottom Line</span>
            <span className="block text-2xl font-bold text-gray-900" style={{
              fontSize: 22,
              fontWeight: 800,
              lineHeight: 1.35,
              color: "#0c0c14",
              marginBottom: 8,
            }}>Being a Soldier is preparation.</span>
            <span className="block text-2xl font-bold" style={{
              fontSize: 22,
              fontWeight: 800,
              lineHeight: 1.35,
              ...grad,
            }}>Becoming a Lieutenant is evolution.</span>
          </div>

          {/* Rank Specification Table */}
          <div>
            <span className="text-xs uppercase text-gray-400 font-semibold tracking-wider mb-4 block" style={{
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: "#9494aa",
              marginBottom: 16,
            }}>Rank Specification</span>
            
            {/* Row 1 */}
            <div className="flex justify-between items-center py-3 border-b border-gray-100" style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "12px 0",
              borderBottom: "1px solid rgba(12,12,20,0.07)",
            }}>
              <span className="text-sm text-gray-500" style={{ fontSize: 13, color: "#9494aa", fontWeight: 600 }}>Rank Type</span>
              <span className="text-sm font-semibold text-gray-900" style={{ fontSize: 14, color: "#0c0c14", fontWeight: 700 }}>Execution</span>
            </div>

            {/* Row 2 */}
            <div className="flex justify-between items-center py-3 border-b border-gray-100" style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "12px 0",
              borderBottom: "1px solid rgba(12,12,20,0.07)",
            }}>
              <span className="text-sm text-gray-500" style={{ fontSize: 13, color: "#9494aa", fontWeight: 600 }}>Entry via</span>
              <span className="text-sm font-semibold text-gray-900" style={{ fontSize: 14, color: "#0c0c14", fontWeight: 700 }}>Shipped work</span>
            </div>

            {/* Row 3 */}
            <div className="flex justify-between items-center py-3" style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "12px 0",
            }}>
              <span className="text-sm text-gray-500" style={{ fontSize: 13, color: "#9494aa", fontWeight: 600 }}>Output</span>
              <span className="text-sm font-semibold text-gray-900" style={{ fontSize: 14, color: "#0c0c14", fontWeight: 700 }}>AI MVP + Traction</span>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Mobile CSS */}
      <style jsx>{`
        /* Desktop: Hide sliders */
        @media (min-width: 769px) {
          .lieutenant-intro-slider {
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

          /* Hero grid - stack vertically */
          section > div:first-child .wrap > div {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
            text-align: center !important;
          }

          /* Badge - center on mobile */
          section > div:first-child .wrap > div > div:first-child {
            justify-self: center !important;
          }

          /* Hero title - reduce font size and ensure vertical stacking */
          .lieutenant-hero-title {
            line-height: 1.2 !important;
            text-align: center !important;
          }

          .lieutenant-hero-title .text-3xl {
            font-size: 1.875rem !important;
            line-height: 2.25rem !important;
          }

          /* Hero subtitle - center */
          .lieutenant-hero-title + p {
            text-align: center !important;
            font-size: 14px !important;
          }

          /* TASK 2: Bento Grid - Hide Desktop Cards */
          .lieutenant-bento-grid {
            display: block !important;
          }

          /* Hide desktop intro cards A and B on mobile */
          .lieutenant-card-a,
          .lieutenant-card-b {
            display: none !important;
            visibility: hidden !important;
            height: 0 !important;
            max-height: 0 !important;
            overflow: hidden !important;
            opacity: 0 !important;
            pointer-events: none !important;
            position: absolute !important;
            left: -9999px !important;
          }

          /* TASK 3: Execution Capability Card - Full Width Static */
          .lieutenant-card-c {
            grid-column: 1 / -1 !important;
            padding: 28px 24px !important;
            margin: 0 16px 16px 16px !important;
            width: calc(100% - 32px) !important;
            display: flex !important;
            flex-direction: column !important;
          }

          .lieutenant-card-c > div:first-child {
            font-size: 10px !important;
            margin-bottom: 20px !important;
          }

          .lieutenant-card-c > div:nth-child(2) {
            display: flex !important;
            flex-direction: column !important;
            gap: 0 !important;
          }

          .lieutenant-card-c > div:nth-child(2) > div {
            padding: 12px 0 !important;
          }

          .lieutenant-card-c > div:nth-child(2) > div > span:first-child {
            font-size: 10px !important;
            min-width: 20px !important;
          }

          .lieutenant-card-c > div:nth-child(2) > div > span:last-child {
            font-size: 13px !important;
            line-height: 1.5 !important;
          }

          .lieutenant-card-c > div:last-child {
            margin-top: 20px !important;
            padding-top: 16px !important;
          }

          .lieutenant-card-c > div:last-child p {
            font-size: 13px !important;
            line-height: 1.6 !important;
          }

          /* TASK 4: From Builder to Leader Card - Full Width Mobile */
          .lieutenant-card-d {
            grid-column: 1 / -1 !important;
            margin: 0 16px 16px 16px !important;
            width: calc(100% - 32px) !important;
            padding: 32px 24px !important;
          }

          /* Hero logo visibility and sizing */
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
            filter: drop-shadow(0 8px 32px rgba(251,191,36,0.3)) !important;
          }

          /* Hero title - center on mobile */
          .lieutenant-hero-title {
            font-size: clamp(32px, 8vw, 40px) !important;
            line-height: 1.2 !important;
            text-align: center !important;
          }

          /* Hero subtitle - center */
          .lieutenant-hero-title + p {
            text-align: center !important;
            font-size: 14px !important;
          }
        }

        /* Desktop View */
        @media (min-width: 768px) {
          .hero-logo-img {
            width: 160px !important;
            height: 160px !important;
            object-fit: contain !important;
            filter: drop-shadow(0 8px 32px rgba(251,191,36,0.3)) !important;
          }
        }
      `}</style>
    </section>
  );
}
