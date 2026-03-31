"use client";
import { useRef, useEffect, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

function useCounter(to: number) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const fired = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !fired.current) {
        fired.current = true;
        let start: number | null = null;
        const dur = 2200;
        const tick = (ts: number) => {
          if (!start) start = ts;
          const p = Math.min((ts - start) / dur, 1);
          setVal(Math.round((1 - Math.pow(1 - p, 3)) * to));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [to]);
  return { val, ref };
}

function Reveal({ children, delay = 0, y = 24, style }: {
  children: React.ReactNode; delay?: number; y?: number; style?: React.CSSProperties;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, ease, delay }}
      style={style}
    >{children}</motion.div>
  );
}

const PATHS = [
  {
    num: "01", label: "Build",
    condition: "Ready to build your AI startup prototype and test it in the market",
    cta: "Apply for Udaan Cohort",
    accent: "#6366f1",
  },
  {
    num: "02", label: "Rank",
    condition: "Prepared to enter the Founder Track and earn your rank through contribution",
    cta: "Start Your Application",
    accent: "#8b5cf6",
  },
  {
    num: "03", label: "Contribute",
    condition: "Believe you can contribute to the 1 Lakh Founder Mission through real work",
    cta: "Join Builder Circle",
    accent: "#a78bfa",
  },
];

export default function Vision2030() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 40]);

  const c1 = useCounter(100000);
  const c2 = useCounter(2030);
  const c3 = useCounter(4);

  const [hovPath, setHovPath] = useState<number | null>(null);

  return (
    <section ref={sectionRef} style={{
      background: "#ffffff",
      position: "relative",
      overflow: "hidden",
      fontFamily: "var(--font-dm,'DM Sans',sans-serif)",
      overflowX: "hidden",
    }}>
      {/* Subtle dot grid */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0,
        backgroundImage: "radial-gradient(circle, rgba(99,102,241,0.055) 1px, transparent 1px)",
        backgroundSize: "44px 44px",
      }} />
      {/* Ambient orb */}
      <motion.div style={{
        position: "absolute", top: "-8%", right: "-12%",
        width: "60vw", height: "60vw", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(99,102,241,0.04) 0%, transparent 65%)",
        pointerEvents: "none", zIndex: 0, y: parallaxY,
      }} />

      {/* ═══════════════════════════════════════════════════
          HERO ROW — Vision 2030 Masthead + Opening Statement
      ═══════════════════════════════════════════════════ */}
      <div className="vision-hero-container" style={{
        maxWidth: 1400, margin: "0 auto",
        padding: "120px 64px 0",
        position: "relative", zIndex: 1,
        display: "grid",
        gridTemplateColumns: "1fr 520px",
        gap: "0 80px",
        alignItems: "end",
      }}>
        {/* Masthead */}
        <Reveal>
          <div className="vision-pre-heading" style={{
            fontSize: 9, fontWeight: 700, letterSpacing: "0.28em",
            textTransform: "uppercase", color: "#6366f1",
            marginBottom: 20,
          }}>The Movement</div>
            <h1 className="vision-main-heading" style={{
              fontFamily: "'Nasalization',sans-serif",
              fontSize: "clamp(96px, 14vw, 200px)",
              fontWeight: 400, lineHeight: 0.86,
              letterSpacing: "-0.04em",
              margin: "0 0 0 -5px",
              background: "linear-gradient(140deg, #07070f 0%, #2d2d60 55%, #6366f1 100%)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>
              <span className="vision-line-1">Vision</span><br /><span className="vision-line-2">2030.</span>
            </h1>
        </Reveal>

        {/* Opening statement */}
        <Reveal delay={0.12}>
          <div className="vision-opening-statement" style={{ paddingBottom: 12 }}>
            <p className="vision-paragraph-1" style={{
              fontSize: 18, lineHeight: 1.85, color: "#4a4a68",
              margin: "0 0 20px",
            }}>
              Artificial intelligence is not simply another skill to learn. It is a
              structural layer reshaping how products are built, how services are
              delivered, and how value is created.
            </p>
            <p className="vision-paragraph-2" style={{ fontSize: 18, lineHeight: 1.85, color: "#4a4a68", margin: 0 }}>
              The real difference is between those who{" "}
              <strong style={{ color: "#07070f", fontWeight: 700 }}>choose to build with it</strong>
              {" "}and those who remain observers. The transition is now.
            </p>
          </div>
        </Reveal>
      </div>

      {/* ═══════════════════════════════════════════════════
          BENTO GRID ROW 1 — Stat + Landscape Image (no purple card here)
      ═══════════════════════════════════════════════════ */}
      <div className="bento-grid-row-1" style={{
        maxWidth: 1400, margin: "0 auto",
        padding: "56px 64px 0",
        position: "relative", zIndex: 1,
        display: "grid",
        gridTemplateColumns: "320px 1fr",
        gap: 16,
      }}>
        {/* CELL A — 100,000 stat */}
        <Reveal>
            <div className="target-card" style={{
              background: "linear-gradient(135deg, #f8f8ff 0%, #f0f0fa 100%)",
              border: "1px solid rgba(99,102,241,0.1)",
              borderRadius: 20,
              padding: "36px 32px",
              height: "100%",
              display: "flex", flexDirection: "column", justifyContent: "space-between",
              overflow: "hidden",
            }}>
              <div className="target-label" style={{
                fontSize: 9, fontWeight: 700, letterSpacing: "0.24em",
                textTransform: "uppercase", color: "#6366f1", marginBottom: 20,
              }}>Target</div>
              <div>
                <div className="target-number" style={{
                  fontFamily: "'Nasalization',sans-serif",
                  fontSize: "clamp(36px, 4.5vw, 56px)",
                  fontWeight: 400, lineHeight: 1, color: "#07070f",
                  letterSpacing: "-0.03em", marginBottom: 12,
                  whiteSpace: "nowrap",
                }}>
                  <span ref={c1.ref}>{c1.val.toLocaleString()}</span>
                </div>
                <div className="target-subtitle" style={{ fontSize: 12, color: "#8888a8", fontWeight: 500, letterSpacing: "0.04em", lineHeight: 1.5 }}>
                  AI Startup Founders<br />by 2030
                </div>
              </div>
            </div>
        </Reveal>

        {/* CELL B — Vision image, full landscape */}
        <Reveal delay={0.06}>
          <div className="prestige-card" style={{
            borderRadius: 20,
            overflow: "hidden",
            position: "relative",
            height: 320,
          }}>
            <img
              className="prestige-card-image"
              src="/images/udaan/Vision 2030/Vision.png"
              alt="Vision 2030"
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 30%", display: "block" }}
            />
            <div className="prestige-card-overlay" style={{
              position: "absolute", bottom: 0, left: 0, right: 0,
              background: "linear-gradient(to top, rgba(7,7,15,0.75) 0%, transparent 100%)",
              padding: "40px 36px 28px",
            }}>
              <div className="prestige-card-label" style={{
                fontSize: 9, fontWeight: 700, letterSpacing: "0.22em",
                textTransform: "uppercase", color: "rgba(255,255,255,0.65)",
                marginBottom: 8,
              }}>DAG Army × DAGChain</div>
              <div className="prestige-card-title" style={{ fontSize: 16, color: "#ffffff", fontWeight: 600, lineHeight: 1.4 }}>
                The Prestige Layer of South Asia's AI Startup Movement
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* ═══════════════════════════════════════════════════
          BENTO GRID ROW 2 — Year + Cycle + Mission + Community + Purple card
      ═══════════════════════════════════════════════════ */}
      <div className="bento-grid-row-2" style={{
        maxWidth: 1400, margin: "0 auto",
        padding: "16px 64px 0",
        position: "relative", zIndex: 1,
        display: "grid",
        gridTemplateColumns: "180px 180px 1fr 1fr 280px",
        gap: 16,
      }}>
          {/* CELL — 2030 */}
          <Reveal>
            <div className="cycle-card-2030" style={{
              background: "#07070f",
              borderRadius: 20,
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center",
              height: "100%",
              overflow: "hidden",
              position: "relative",
            }}>
              <div className="cycle-2030-label" style={{
                fontSize: 9, fontWeight: 700, letterSpacing: "0.24em",
                textTransform: "uppercase", color: "rgba(163,163,255,0.6)",
                position: "absolute", top: 24,
              }}>Target year</div>
              <div className="cycle-2030-number" style={{
                fontFamily: "'Nasalization',sans-serif",
                fontSize: "clamp(42px, 4.5vw, 62px)",
                fontWeight: 400, lineHeight: 1, color: "#ffffff",
                letterSpacing: "-0.02em",
                transform: "rotate(-90deg)",
                whiteSpace: "nowrap",
              }}>
                <span ref={c2.ref}>{c2.val}</span>
              </div>
            </div>
          </Reveal>

        {/* CELL — 4× */}
        <Reveal delay={0.04}>
          <div className="cycle-card-4x" style={{
            background: "linear-gradient(135deg, #faf8ff 0%, #f3f0ff 100%)",
            border: "1px solid rgba(99,102,241,0.12)",
            borderRadius: 20, padding: "40px 32px",
            display: "flex", flexDirection: "column", justifyContent: "space-between",
            height: "100%",
          }}>
            <div className="cycle-4x-label" style={{
              fontSize: 9, fontWeight: 700, letterSpacing: "0.24em",
              textTransform: "uppercase", color: "#6366f1",
            }}>Cycle</div>
            <div>
              <div className="cycle-4x-number" style={{
                fontFamily: "'Nasalization',sans-serif",
                fontSize: "clamp(38px, 4vw, 58px)",
                fontWeight: 400, lineHeight: 1, color: "#07070f",
                letterSpacing: "-0.02em", marginBottom: 8,
              }}>
                <span ref={c3.ref}>{c3.val}</span>×
              </div>
              <div className="cycle-4x-subtitle" style={{ fontSize: 11, color: "#9090b8", fontWeight: 500 }}>
                Week builder cycle
              </div>
            </div>
          </div>
        </Reveal>

        {/* CELL — 1 Lakh Mission */}
        <Reveal delay={0.08}>
          <div className="cycle-card-mission" style={{
            background: "#ffffff",
            border: "1px solid rgba(99,102,241,0.09)",
            borderRadius: 20, padding: "40px 40px",
            height: "100%",
          }}>
            <div style={{
              display: "flex", justifyContent: "space-between", alignItems: "flex-start",
              marginBottom: 28,
            }}>
              <div style={{
                fontSize: 9, fontWeight: 700, letterSpacing: "0.24em",
                textTransform: "uppercase", color: "#6366f1",
              }}>The Mission</div>
                <div style={{
                  fontFamily: "'Nasalization',sans-serif",
                  fontSize: 64, fontWeight: 400, lineHeight: 1,
                color: "transparent",
                WebkitTextStroke: "1px rgba(99,102,241,0.1)",
                letterSpacing: "-0.04em",
                userSelect: "none",
              }}>1L</div>
            </div>
              <h3 style={{
                fontFamily: "'Nasalization',sans-serif",
                fontSize: "clamp(18px, 1.8vw, 24px)",
                fontWeight: 400, lineHeight: 1.2,
                letterSpacing: "-0.01em", color: "#07070f",
                margin: "0 0 20px",
              }}>
                1 Lakh Founder Mission.
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {[
                { n: "01", t: "Working professionals with validated ideas" },
                { n: "02", t: "Disciplined runway from idea to prototype" },
                { n: "03", t: "Peer accountability inside a builder cohort" },
                { n: "04", t: "Contribution-driven ownership ecosystem" },
              ].map((item, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 16,
                  padding: "12px 0",
                  borderTop: i > 0 ? "1px solid rgba(99,102,241,0.06)" : "none",
                }}>
                  <span style={{
                    fontFamily: "'Nasalization',sans-serif",
                    fontSize: 10, color: "#6366f1",
                    letterSpacing: "0.06em", flexShrink: 0,
                    opacity: 0.5,
                  }}>{item.n}</span>
                  <span style={{
                    fontSize: 13, lineHeight: 1.5, color: "#44445a", fontWeight: 500,
                  }}>{item.t}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* CELL — Collaborative AI Community */}
        <Reveal delay={0.12}>
          <div className="cycle-card-community" style={{
            background: "#ffffff",
            border: "1px solid rgba(99,102,241,0.09)",
            borderRadius: 20, padding: "40px 40px",
            height: "100%",
          }}>
            <div style={{
              fontSize: 9, fontWeight: 700, letterSpacing: "0.24em",
              textTransform: "uppercase", color: "#6366f1",
              marginBottom: 28,
            }}>Operating Principle</div>
              <h3 style={{
                fontFamily: "'Nasalization',sans-serif",
                fontSize: "clamp(18px, 1.8vw, 24px)",
                fontWeight: 400, lineHeight: 1.2,
                letterSpacing: "-0.01em", color: "#07070f",
                margin: "0 0 24px",
              }}>
                Collaborative AI<br />Founder Community.
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {[
                "Ideas refined through collective feedback",
                "Traction strengthened from the start",
                "Challenges addressed openly",
                "No founder struggles in silence",
                "Network grows stronger with every builder",
              ].map((text, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "flex-start", gap: 12,
                  padding: "11px 0",
                  borderTop: i > 0 ? "1px solid rgba(99,102,241,0.06)" : "none",
                }}>
                  <div style={{
                    width: 18, height: 18, borderRadius: "50%",
                    background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0, marginTop: 2,
                  }}>
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                      <path d="M1.5 4h5M4 1.5l2.5 2.5L4 6.5" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span style={{ fontSize: 13, lineHeight: 1.55, color: "#44445a", fontWeight: 500 }}>{text}</span>
                </div>
              ))}
            </div>
          </div>
          </Reveal>

        {/* CELL — Purple "Compounding impact" card (was Row 1 CELL C) */}
        <Reveal delay={0.14}>
          <div className="cycle-card-impact" style={{
            background: "linear-gradient(160deg, #5457e8 0%, #7c3aed 100%)",
            borderRadius: 20,
            padding: "40px 32px",
            height: "100%",
            display: "flex", flexDirection: "column", justifyContent: "space-between",
          }}>
            <div style={{
              fontSize: 9, fontWeight: 700, letterSpacing: "0.24em",
              textTransform: "uppercase", color: "rgba(255,255,255,0.55)",
              marginBottom: 20,
            }}>Impact</div>
            <div>
              <div style={{
                fontFamily: "'Nasalization',sans-serif",
                fontSize: "clamp(20px, 2.2vw, 28px)",
                fontWeight: 400, lineHeight: 1.25,
                color: "#ffffff",
                marginBottom: 16,
                letterSpacing: "-0.01em",
              }}>
                Not a symbolic number.<br />Compounding impact.
              </div>
              <p style={{
                fontSize: 13, lineHeight: 1.8, color: "rgba(255,255,255,0.65)",
                margin: 0,
              }}>
                Structured builder cycles shifting identity from consumption to creation,
                building ownership-driven founders across South Asia.
              </p>
            </div>
          </div>
        </Reveal>
        </div>

        {/* ═══════════════════════════════════════════════════
            THE PRINCIPLE — Full-width editorial quote strip
      ═══════════════════════════════════════════════════ */}
      <div className="principle-section-wrapper" style={{
        maxWidth: 1400, margin: "0 auto",
        padding: "16px 64px 0",
        position: "relative", zIndex: 1,
      }}>
        <Reveal>
          <div className="principle-container" style={{
            background: "linear-gradient(135deg, #07070f 0%, #1a1a3e 100%)",
            borderRadius: 20,
            padding: "72px 80px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "0 80px",
            alignItems: "center",
          }}>
            {/* Left — label + quote */}
            <div className="principle-cycle-1">
              <div style={{
                display: "flex", alignItems: "center", gap: 14, marginBottom: 40,
              }}>
                <div style={{ height: 2, width: 32, background: "linear-gradient(90deg,#6366f1,#a78bfa)", flexShrink: 0 }} />
                <span style={{
                  fontSize: 9, fontWeight: 700, letterSpacing: "0.28em",
                  textTransform: "uppercase", color: "rgba(163,163,255,0.7)",
                }}>The Principle</span>
              </div>
              <blockquote style={{ margin: 0 }}>
                  <p style={{
                    fontFamily: "'Nasalization',sans-serif",
                    fontStyle: "normal", fontWeight: 400,
                    fontSize: "clamp(18px, 2vw, 28px)",
                    lineHeight: 1.5, color: "rgba(255,255,255,0.9)",
                    margin: "0 0 16px",
                  }}>
                    "Learning tools will always be available.
                    Structured builder ecosystems are rare.
                  </p>
                  <p style={{
                    fontFamily: "'Nasalization',sans-serif",
                    fontStyle: "normal", fontWeight: 400,
                    fontSize: "clamp(18px, 2vw, 28px)",
                    lineHeight: 1.5,
                    background: "linear-gradient(120deg,#818cf8,#c4b5fd)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                    margin: 0,
                  }}>
                    This movement replaces passive awareness with accountable action."
                  </p>
                </blockquote>
            </div>

            {/* Right — 3 pillars + description */}
            <div className="principle-cycle-2">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 40 }}>
                {[
                  { label: "Structured", sub: "Ecosystem" },
                  { label: "Curated", sub: "Selection" },
                  { label: "Execution", sub: "Focused" },
                ].map((item, i) => (
                  <div key={i} style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 12, padding: "20px 18px",
                  }}>
                      <div style={{
                        fontFamily: "'Nasalization',sans-serif",
                        fontSize: 15, fontWeight: 400, color: "#818cf8",
                        marginBottom: 6,
                        letterSpacing: "0.01em",
                      }}>{item.label}</div>
                    <div style={{
                      fontSize: 9, fontWeight: 700, letterSpacing: "0.14em",
                      textTransform: "uppercase", color: "rgba(163,163,255,0.45)",
                    }}>{item.sub}</div>
                  </div>
                ))}
              </div>
              <p style={{
                fontSize: 15, lineHeight: 1.9, color: "rgba(255,255,255,0.55)",
                margin: "0 0 16px",
              }}>
                It turns ambition into measurable execution — and execution into a credential
                that compounds in credibility over time.
              </p>
              <p style={{
                fontSize: 15, lineHeight: 1.9,
                color: "rgba(255,255,255,0.7)",
                fontWeight: 600, margin: 0,
              }}>
                Udaan is not an information program. It is a structured entry into a
                serious AI Startup Ecosystem.
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      {/* ═══════════════════════════════════════════════════
            YOUR NEXT STEP + CHOOSE YOUR PATH — Side by side
        ═══════════════════════════════════════════════════ */}
        <div className="nextstep-path-container" style={{
          maxWidth: 1400, margin: "0 auto",
          padding: "16px 64px 0",
          position: "relative", zIndex: 1,
          display: "grid",
          gridTemplateColumns: "420px 1fr",
          gap: 16,
          alignItems: "stretch",
        }}>
          {/* Left — Your Next Step narrative */}
          <Reveal style={{ height: "100%" }}>
            <div className="nextstep-card" style={{
              background: "linear-gradient(180deg, #f8f8ff 0%, #f0f0fa 100%)",
              border: "1px solid rgba(99,102,241,0.1)",
              borderRadius: 20,
                padding: "72px 64px",
                height: "100%",
                display: "flex", flexDirection: "column", justifyContent: "space-between",
            }}>
            <div>
              <div className="nextstep-preheading" style={{
                fontSize: 9, fontWeight: 700, letterSpacing: "0.28em",
                textTransform: "uppercase", color: "#6366f1", marginBottom: 28,
              }}>Your Next Step</div>
                <h2 className="nextstep-heading" style={{
                  fontFamily: "'Nasalization',sans-serif",
                  fontSize: "clamp(32px, 3.5vw, 52px)",
                  fontWeight: 400, lineHeight: 1.1,
                  letterSpacing: "-0.02em", color: "#07070f",
                  margin: "0 0 36px",
                }}>
                  Into the<br />
                  <span style={{ color: "#6366f1" }}>AI Startup</span><br />
                  Ecosystem.
                </h2>
              <div className="nextstep-paragraphs-wrapper">
                <p className="nextstep-paragraph-1" style={{
                  fontSize: 15, lineHeight: 1.9, color: "#5a5a78",
                  margin: "0 0 24px",
                }}>
                  You have read about the ranks. You have seen the pathway. You understand
                  the difference between learning tools and building real solutions.
                </p>
                <p className="nextstep-paragraph-2" style={{
                  fontSize: 15, lineHeight: 1.9, color: "#5a5a78",
                  margin: "0 0 32px",
                }}>
                  Built for people who want to launch, validate, and scale responsibly.
                  Every cohort is curated through a defined{" "}
                  <strong style={{ color: "#6366f1", fontWeight: 700 }}>Builder Selection Process</strong>.
                  Seats are limited — not for marketing, but to protect focus and mentorship depth.
                </p>
              </div>
            </div>
            <div className="nextstep-quote" style={{
              borderLeft: "3px solid #6366f1", paddingLeft: 18,
            }}>
              <p style={{
                fontSize: 14, lineHeight: 1.85, color: "#44445a", fontWeight: 600,
                margin: 0,
              }}>
                If you are ready to build an MVP, validate with real users, and step into
                structured founder accountability —{" "}
                <span style={{ color: "#6366f1" }}>this is where that journey begins.</span>
              </p>
            </div>
          </div>
        </Reveal>

          {/* Right — Choose Your Path + Closing Declaration stacked */}
          <div className="path-closing-wrapper" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Choose Your Path Section */}
            <div className="path-section-container">
            <div className="path-section">
              <Reveal delay={0.04}>
                <div className="path-heading" style={{
                  fontSize: 9, fontWeight: 700, letterSpacing: "0.28em",
                  textTransform: "uppercase", color: "#a0a0c4",
                  paddingLeft: 4,
                }}>Choose Your Path</div>
              </Reveal>
              <div className="path-cards-wrapper">
                {PATHS.map((item, i) => (
                  <Reveal key={i} delay={0.06 + i * 0.08}>
                    <div
                      className={`path-card-${i + 1}`}
                      onMouseEnter={() => setHovPath(i)}
                      onMouseLeave={() => setHovPath(null)}
                      style={{
                        background: hovPath === i ? "#ffffff" : "#fafafa",
                        border: `1px solid ${hovPath === i ? item.accent + "44" : "rgba(99,102,241,0.08)"}`,
                        borderRadius: 16,
                        padding: "28px 32px",
                        display: "grid",
                        gridTemplateColumns: "48px 1fr auto",
                        gap: "0 24px",
                        alignItems: "center",
                        cursor: "pointer",
                        transition: "all 0.32s cubic-bezier(0.16,1,0.3,1)",
                        boxShadow: hovPath === i ? `0 16px 48px rgba(99,102,241,0.10)` : "none",
                        transform: hovPath === i ? "translateX(6px)" : "translateX(0)",
                      }}
                    >
                      <div className="path-card-number" style={{
                        fontFamily: "'Nasalization',sans-serif",
                        fontSize: 13, color: item.accent,
                        letterSpacing: "0.06em", opacity: hovPath === i ? 1 : 0.45,
                        transition: "opacity 0.3s",
                      }}>{item.num}</div>
                      <div className="path-card-content">
                        <div className="path-card-label" style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                          <div style={{ width: 6, height: 6, borderRadius: "50%", background: item.accent, flexShrink: 0 }} />
                          <span style={{
                            fontSize: 11, fontWeight: 700, letterSpacing: "0.1em",
                            textTransform: "uppercase", color: item.accent,
                          }}>{item.label}</span>
                        </div>
                        <p className="path-card-description" style={{ fontSize: 14, lineHeight: 1.7, color: "#44445a", margin: 0, fontWeight: 500 }}>{item.condition}</p>
                      </div>
                        <div style={{
                          display: "flex", alignItems: "center", gap: 8,
                          opacity: hovPath === i ? 1 : 0,
                          transition: "opacity 0.3s", whiteSpace: "nowrap",
                        }}>
                          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                            <path d="M3 8h10M9 4l4 4-4 4" stroke={item.accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

                        </svg>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
            </div>

            {/* Closing declaration — fills remaining height to align with left card bottom */}
            <div className="closing-section-container">
            <Reveal delay={0.28} style={{ flex: 1 }}>
              <div className="closing-card" style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "0 48px",
                alignItems: "center",
                padding: "48px 56px",
                background: "linear-gradient(135deg, #fafafe 0%, #f4f0ff 100%)",
                border: "1px solid rgba(99,102,241,0.1)",
                borderRadius: 20,
                position: "relative",
                overflow: "hidden",
                height: "100%",
              }}>
                {/* Ghost watermark */}
                <div style={{
                  position: "absolute", right: -10, top: "50%",
                  transform: "translateY(-50%)",
                  fontFamily: "'Nasalization',sans-serif",
                  fontSize: "clamp(60px, 8vw, 120px)",
                  fontWeight: 400, lineHeight: 1,
                  color: "transparent",
                  WebkitTextStroke: "1px rgba(99,102,241,0.06)",
                  letterSpacing: "-0.04em",
                  userSelect: "none", pointerEvents: "none",
                  whiteSpace: "nowrap",
                }}>ACTION</div>

                <div className="closing-top-content" style={{ position: "relative", zIndex: 1 }}>
                  <div className="closing-accent-line" style={{ height: 2, width: 40, background: "linear-gradient(90deg,#6366f1,#a78bfa)", marginBottom: 28 }} />
                  <p className="closing-heading-line1" style={{
                    fontFamily: "'Nasalization',sans-serif",
                    fontWeight: 400,
                    fontSize: "clamp(16px, 1.8vw, 26px)",
                    lineHeight: 1.35, color: "#07070f",
                    margin: "0 0 10px",
                    letterSpacing: "-0.02em",
                  }}>
                    The ecosystem is structured.<br />The pathway is clear.
                  </p>
                  <p className="closing-heading-line2" style={{
                    fontFamily: "'Nasalization',sans-serif",
                    fontWeight: 400,
                    fontSize: "clamp(16px, 1.8vw, 26px)",
                    lineHeight: 1.35,
                    letterSpacing: "-0.02em",
                    background: "linear-gradient(120deg,#6366f1,#a78bfa)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                    margin: 0,
                  }}>
                    The next move belongs to you.
                  </p>
                </div>

                <div className="closing-bottom-cta" style={{ position: "relative", zIndex: 1 }}>
                  <p className="closing-invitation" style={{ fontSize: 14, lineHeight: 1.9, color: "#6060a8", margin: "0 0 6px" }}>
                    This is your invitation to
                  </p>
                  <p className="closing-action-text" style={{
                    fontFamily: "'Nasalization',sans-serif",
                    fontSize: "clamp(13px, 1.4vw, 20px)",
                    fontWeight: 400,
                    background: "linear-gradient(120deg,#6366f1,#a78bfa)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                    margin: "0 0 28px", lineHeight: 1.4, letterSpacing: "-0.01em",
                  }}>
                    move from intention to action.
                  </p>
                    <div className="closing-buttons" style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                      <button onClick={() => window.dispatchEvent(new CustomEvent("dagarmy:open-signin"))} style={{
                        display: "inline-flex", alignItems: "center", gap: 8,
                        background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
                        color: "#ffffff", textDecoration: "none",
                        fontFamily: "var(--font-dm,'DM Sans',sans-serif)",
                        fontSize: 13, fontWeight: 700, letterSpacing: "0.02em",
                        padding: "12px 24px", borderRadius: 100,
                        boxShadow: "0 8px 24px rgba(99,102,241,0.28)",
                        border: "none", cursor: "pointer",
                      }}>
                        Apply Now
                        <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                          <path d="M3 8h10M9 4l4 4-4 4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                      <a href="/blog" style={{
                        display: "inline-flex", alignItems: "center",
                        background: "transparent", color: "#6366f1", textDecoration: "none",
                        fontFamily: "var(--font-dm,'DM Sans',sans-serif)",
                        fontSize: 13, fontWeight: 700,
                        padding: "12px 24px", borderRadius: 100,
                        border: "1.5px solid rgba(99,102,241,0.25)",
                      }}>
                        Learn More
                      </a>
                    </div>
                </div>
              </div>
            </Reveal>
            </div>
          </div>
        </div>

        {/* bottom spacer */}
        <div style={{ height: 120 }} />

      {/* ═══════════════════════════════════════════════════
          MOBILE RESPONSIVE CSS - VISION 2030 SECTIONS
      ═══════════════════════════════════════════════════ */}
      <style jsx>{`
        /* Base Layout (Desktop): > 768px - NO CHANGES */
        
        /* Mobile-only infinite looping keyframe animations */
        /* Target & Prestige Cards (Bento Row 1) */
        @keyframes card1Loop {
          0% {
            opacity: 0;
            transform: translateX(-100%);
            z-index: 1;
          }
          8% {
            opacity: 1;
            transform: translateX(0);
            z-index: 2;
          }
          42% {
            opacity: 1;
            transform: translateX(0);
            z-index: 2;
          }
          50% {
            opacity: 0;
            transform: translateX(100%);
            z-index: 1;
          }
          100% {
            opacity: 0;
            transform: translateX(-100%);
            z-index: 1;
          }
        }

        @keyframes card2Loop {
          0% {
            opacity: 0;
            transform: translateX(100%);
            z-index: 1;
          }
          50% {
            opacity: 0;
            transform: translateX(100%);
            z-index: 1;
          }
          58% {
            opacity: 1;
            transform: translateX(0);
            z-index: 2;
          }
          92% {
            opacity: 1;
            transform: translateX(0);
            z-index: 2;
          }
          100% {
            opacity: 0;
            transform: translateX(-100%);
            z-index: 1;
          }
        }

        /* 4-Cycle Loop for Bento Row 2 (12s total) */
        /* Cycle 1: 2030 card - Bottom to Top (0-3s) */
        @keyframes cycle2030Loop {
          0% {
            opacity: 0;
            transform: translateY(100%);
            z-index: 2;
          }
          4% {
            opacity: 1;
            transform: translateY(0);
            z-index: 2;
          }
          21% {
            opacity: 1;
            transform: translateY(0);
            z-index: 2;
          }
          25% {
            opacity: 0;
            transform: translateY(-100%);
            z-index: 1;
          }
          100% {
            opacity: 0;
            transform: translateY(100%);
            z-index: 1;
          }
        }

        /* Cycle 1: 4x card - Top to Bottom (0-3s) */
        @keyframes cycle4xLoop {
          0% {
            opacity: 0;
            transform: translateY(-100%);
            z-index: 2;
          }
          4% {
            opacity: 1;
            transform: translateY(0);
            z-index: 2;
          }
          21% {
            opacity: 1;
            transform: translateY(0);
            z-index: 2;
          }
          25% {
            opacity: 0;
            transform: translateY(100%);
            z-index: 1;
          }
          100% {
            opacity: 0;
            transform: translateY(-100%);
            z-index: 1;
          }
        }

        /* Cycle 2: Mission - Bottom to Top (3-6s) */
        @keyframes cycleMissionLoop {
          0%, 25% {
            opacity: 0;
            transform: translateY(100%);
            z-index: 1;
          }
          29% {
            opacity: 1;
            transform: translateY(0);
            z-index: 2;
          }
          46% {
            opacity: 1;
            transform: translateY(0);
            z-index: 2;
          }
          50% {
            opacity: 0;
            transform: translateY(-100%);
            z-index: 1;
          }
          100% {
            opacity: 0;
            transform: translateY(100%);
            z-index: 1;
          }
        }

        /* Cycle 3: Community - Top to Bottom (6-9s) */
        @keyframes cycleCommunityLoop {
          0%, 50% {
            opacity: 0;
            transform: translateY(-100%);
            z-index: 1;
          }
          54% {
            opacity: 1;
            transform: translateY(0);
            z-index: 2;
          }
          71% {
            opacity: 1;
            transform: translateY(0);
            z-index: 2;
          }
          75% {
            opacity: 0;
            transform: translateY(100%);
            z-index: 1;
          }
          100% {
            opacity: 0;
            transform: translateY(-100%);
            z-index: 1;
          }
        }

        /* Cycle 4: Impact - Bottom to Top (9-12s) */
        @keyframes cycleImpactLoop {
          0%, 75% {
            opacity: 0;
            transform: translateY(100%);
            z-index: 1;
          }
          79% {
            opacity: 1;
            transform: translateY(0);
            z-index: 2;
          }
          96% {
            opacity: 1;
            transform: translateY(0);
            z-index: 2;
          }
          100% {
            opacity: 0;
            transform: translateY(-100%);
            z-index: 1;
          }
        }

        /* The Principle Section - 8s Alternating Loop (2 Cycles) */
        /* Cycle 1: Quote (Left) - 0-4s */
        @keyframes principleCycle1Loop {
          0% {
            opacity: 0;
            transform: translateX(-100%);
            z-index: 2;
          }
          5% {
            opacity: 1;
            transform: translateX(0);
            z-index: 2;
          }
          45% {
            opacity: 1;
            transform: translateX(0);
            z-index: 2;
          }
          50% {
            opacity: 0;
            transform: translateX(100%);
            z-index: 1;
          }
          100% {
            opacity: 0;
            transform: translateX(-100%);
            z-index: 1;
          }
        }

        /* Cycle 2: Trait Boxes (Right) - 4-8s */
        @keyframes principleCycle2Loop {
          0%, 50% {
            opacity: 0;
            transform: translateX(100%);
            z-index: 1;
          }
          55% {
            opacity: 1;
            transform: translateX(0);
            z-index: 2;
          }
          95% {
            opacity: 1;
            transform: translateX(0);
            z-index: 2;
          }
          100% {
            opacity: 0;
            transform: translateX(-100%);
            z-index: 1;
          }
        }

        /* Closing Declaration - Bottom CTA Slide Down Animation */
        @keyframes slideDownFade {
          0% {
            opacity: 0;
            transform: translateY(-30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Choose Your Path Cards - 12s Vertical Sliding (3 Cards) */
        /* Card 1: Build - Bottom to Top (0-4s) */
        @keyframes pathCard1Loop {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          2% {
            opacity: 1;
            transform: translateY(0);
          }
          31% {
            opacity: 1;
            transform: translateY(0);
          }
          33% {
            opacity: 0;
            transform: translateY(-20px);
          }
          100% {
            opacity: 0;
            transform: translateY(20px);
          }
        }

        /* Card 2: Rank - Bottom to Top (4-8s) */
        @keyframes pathCard2Loop {
          0%, 33% {
            opacity: 0;
            transform: translateY(20px);
          }
          35% {
            opacity: 1;
            transform: translateY(0);
          }
          64% {
            opacity: 1;
            transform: translateY(0);
          }
          66% {
            opacity: 0;
            transform: translateY(-20px);
          }
          100% {
            opacity: 0;
            transform: translateY(20px);
          }
        }

        /* Card 3: Contribute - Bottom to Top (8-12s) */
        @keyframes pathCard3Loop {
          0%, 66% {
            opacity: 0;
            transform: translateY(20px);
          }
          68% {
            opacity: 1;
            transform: translateY(0);
          }
          97% {
            opacity: 1;
            transform: translateY(0);
          }
          100% {
            opacity: 0;
            transform: translateY(-20px);
          }
        }

        /* Next Step Card - 8s Sandwich Animation (2 Paragraphs) */
        /* Paragraph 1 - Left Slide (0-4s) */
        @keyframes nextstepPara1Loop {
          0% {
            opacity: 0;
            transform: translateX(-100%);
            z-index: 2;
          }
          5% {
            opacity: 1;
            transform: translateX(0);
            z-index: 2;
          }
          45% {
            opacity: 1;
            transform: translateX(0);
            z-index: 2;
          }
          50% {
            opacity: 0;
            transform: translateX(100%);
            z-index: 1;
          }
          100% {
            opacity: 0;
            transform: translateX(-100%);
            z-index: 1;
          }
        }

        /* Paragraph 2 - Right Slide (4-8s) */
        @keyframes nextstepPara2Loop {
          0%, 50% {
            opacity: 0;
            transform: translateX(100%);
            z-index: 1;
          }
          55% {
            opacity: 1;
            transform: translateX(0);
            z-index: 2;
          }
          95% {
            opacity: 1;
            transform: translateX(0);
            z-index: 2;
          }
          100% {
            opacity: 0;
            transform: translateX(-100%);
            z-index: 1;
          }
        }
        
        /* Tablet & Mobile: max-width: 768px */
        @media (max-width: 768px) {
          /* Bento Grid Row 1 - Same Space Container */
          .bento-grid-row-1 {
            position: relative !important;
            display: block !important;
            grid-template-columns: unset !important;
            gap: 0 !important;
            padding-left: 20px !important;
            padding-right: 20px !important;
            padding-top: 0 !important;
            padding-bottom: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
            margin-left: 0 !important;
            margin-right: 0 !important;
            min-height: 200px !important;
            overflow-x: hidden !important;
            overflow-y: hidden !important;
          }

          /* Target Card - Infinite Loop from LEFT */
          .target-card {
            position: absolute !important;
            top: 0 !important;
            left: 20px !important;
            right: 20px !important;
            width: auto !important;
            height: 100% !important;
            min-height: 160px !important;
            padding: 16px 14px !important;
            animation: card1Loop 6s cubic-bezier(0.16, 1, 0.3, 1) infinite;
            opacity: 0;
          }

          .target-label {
            font-size: 8px !important;
            margin-bottom: 12px !important;
          }

          .target-number {
            font-size: 32px !important;
            margin-bottom: 8px !important;
          }

          .target-subtitle {
            font-size: 10px !important;
            line-height: 1.4 !important;
          }

          /* Prestige Card - Infinite Loop from RIGHT - Premium Professional Design */
          .prestige-card {
            position: absolute !important;
            top: 0 !important;
            left: 20px !important;
            right: 20px !important;
            width: auto !important;
            height: 100% !important;
            min-height: 180px !important;
            padding: 0 !important;
            animation: card2Loop 6s cubic-bezier(0.16, 1, 0.3, 1) infinite;
            opacity: 0;
            background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%) !important;
            backdrop-filter: blur(10px) !important;
            border: 1px solid rgba(99, 102, 241, 0.15) !important;
            box-shadow: 0 4px 20px rgba(99, 102, 241, 0.12), 0 0 40px rgba(99, 102, 241, 0.08) !important;
            border-radius: 16px !important;
            overflow: hidden !important;
          }

          .prestige-card-image {
            width: 100% !important;
            height: 110px !important;
            object-fit: contain !important;
            object-position: center !important;
            border-radius: 16px 16px 0 0 !important;
            margin-bottom: 0 !important;
            display: block !important;
            background: linear-gradient(135deg, #2d3561 0%, #1f2544 100%) !important;
            padding: 8px !important;
          }

          .prestige-card-overlay {
            position: relative !important;
            background: linear-gradient(to bottom, rgba(7, 7, 15, 0.85) 0%, rgba(7, 7, 15, 0.95) 100%) !important;
            backdrop-filter: blur(12px) !important;
            padding: 12px 16px 14px !important;
            border-radius: 0 0 16px 16px !important;
            border-top: 1px solid rgba(99, 102, 241, 0.25) !important;
          }

          .prestige-card-label {
            font-size: 6px !important;
            letter-spacing: 0.24em !important;
            color: rgba(163, 163, 255, 0.85) !important;
            margin-bottom: 6px !important;
            text-shadow: 0 2px 6px rgba(99, 102, 241, 0.4) !important;
            font-weight: 700 !important;
            text-transform: uppercase !important;
          }

          .prestige-card-title {
            font-size: 11px !important;
            line-height: 1.45 !important;
            color: #ffffff !important;
            font-weight: 600 !important;
            text-shadow: 0 2px 8px rgba(0, 0, 0, 0.6) !important;
            letter-spacing: 0.01em !important;
          }

          /* Bento Grid Row 2 - 4-Cycle Infinite Loop Container */
          .bento-grid-row-2 {
            position: relative !important;
            display: block !important;
            grid-template-columns: unset !important;
            gap: 0 !important;
            padding-left: 20px !important;
            padding-right: 20px !important;
            padding-top: 0 !important;
            padding-bottom: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
            margin-left: 0 !important;
            margin-right: 0 !important;
            min-height: 420px !important;
            overflow-x: hidden !important;
            overflow-y: hidden !important;
          }

          /* Cycle 1: 2030 + 4x (Side-by-Side) - Wrapper */
          .cycle-card-2030,
          .cycle-card-4x {
            position: absolute !important;
            top: 0 !important;
            width: calc(48% - 10px) !important;
            height: 100% !important;
            min-height: 400px !important;
            opacity: 0;
            animation: cycle2030Loop 12s cubic-bezier(0.16, 1, 0.3, 1) infinite;
            box-sizing: border-box !important;
          }

          .cycle-card-2030 {
            left: 20px !important;
            animation-name: cycle2030Loop;
            padding: 14px !important;
            min-height: 180px !important;
          }

          .cycle-2030-label {
            font-size: 7px !important;
            top: 12px !important;
          }

          .cycle-2030-number {
            font-size: 36px !important;
          }

          .cycle-card-4x {
            right: 20px !important;
            left: auto !important;
            animation-name: cycle4xLoop;
            padding: 14px !important;
            min-height: 180px !important;
          }

          .cycle-4x-label {
            font-size: 7px !important;
          }

          .cycle-4x-number {
            font-size: 32px !important;
            margin-bottom: 6px !important;
          }

          .cycle-4x-subtitle {
            font-size: 9px !important;
          }

          /* Cycle 2: Mission Card */
          .cycle-card-mission {
            position: absolute !important;
            top: 0 !important;
            left: 20px !important;
            right: 20px !important;
            width: auto !important;
            height: 100% !important;
            min-height: 400px !important;
            padding: 28px 24px !important;
            opacity: 0;
            animation: cycleMissionLoop 12s cubic-bezier(0.16, 1, 0.3, 1) infinite;
            box-sizing: border-box !important;
          }

          /* Cycle 3: Community Card */
          .cycle-card-community {
            position: absolute !important;
            top: 0 !important;
            left: 20px !important;
            right: 20px !important;
            width: auto !important;
            height: 100% !important;
            min-height: 400px !important;
            padding: 28px 24px !important;
            opacity: 0;
            animation: cycleCommunityLoop 12s cubic-bezier(0.16, 1, 0.3, 1) infinite;
            box-sizing: border-box !important;
          }

          /* Cycle 4: Impact Card */
          .cycle-card-impact {
            position: absolute !important;
            top: 0 !important;
            left: 20px !important;
            right: 20px !important;
            width: auto !important;
            height: 100% !important;
            min-height: 400px !important;
            padding: 28px 24px !important;
            opacity: 0;
            animation: cycleImpactLoop 12s cubic-bezier(0.16, 1, 0.3, 1) infinite;
            box-sizing: border-box !important;
          }

          /* The Principle Section - Parent Wrapper */
          .principle-section-wrapper {
            padding: 0 20px !important;
          }

          /* The Principle Section - 8s Alternating Animation */
          .principle-container {
            position: relative !important;
            display: block !important;
            grid-template-columns: unset !important;
            gap: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
            margin: 0 auto !important;
            padding: 24px 20px !important;
            min-height: 320px !important;
            overflow: hidden !important;
            border-radius: 20px !important;
          }

          /* Cycle 1: Quote (Left Content) - 0-4s */
          .principle-cycle-1 {
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            width: 100% !important;
            height: 100% !important;
            padding: 20px 16px !important;
            opacity: 0;
            animation: principleCycle1Loop 8s cubic-bezier(0.16, 1, 0.3, 1) infinite;
            display: flex !important;
            flex-direction: column !important;
            justify-content: center !important;
          }

          .principle-cycle-1 blockquote p {
            font-size: 15px !important;
            line-height: 1.5 !important;
            margin-bottom: 12px !important;
          }

          .principle-cycle-1 blockquote p:last-child {
            font-size: 14px !important;
            line-height: 1.5 !important;
            margin-bottom: 0 !important;
          }

          /* Cycle 2: Trait Boxes (Right Content) - 4-8s - COMPACT DESIGN */
          .principle-cycle-2 {
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            width: 100% !important;
            height: 100% !important;
            padding: 20px 16px !important;
            opacity: 0;
            animation: principleCycle2Loop 8s cubic-bezier(0.16, 1, 0.3, 1) infinite;
            display: flex !important;
            flex-direction: column !important;
            justify-content: center !important;
          }

          /* Compact Horizontal Pill Layout - Single Line */
          .principle-cycle-2 > div:first-child {
            display: flex !important;
            flex-direction: row !important;
            flex-wrap: nowrap !important;
            justify-content: center !important;
            gap: 6px !important;
            margin-bottom: 24px !important;
            grid-template-columns: unset !important;
          }

          /* Minimal Pill/Badge Styling - Single Line Fit */
          .principle-cycle-2 > div:first-child > div {
            background: transparent !important;
            border: 1px solid rgba(99, 102, 241, 0.3) !important;
            border-radius: 16px !important;
            padding: 8px 10px !important;
            display: inline-flex !important;
            flex-direction: column !important;
            align-items: center !important;
            gap: 3px !important;
            flex: 0 1 auto !important;
            min-width: 0 !important;
          }

          /* Compact Typography for Trait Labels */
          .principle-cycle-2 > div:first-child > div > div:first-child {
            font-size: 10px !important;
            margin-bottom: 0 !important;
            line-height: 1.2 !important;
            white-space: nowrap !important;
          }

          .principle-cycle-2 > div:first-child > div > div:last-child {
            font-size: 7px !important;
            line-height: 1.2 !important;
            white-space: nowrap !important;
            text-transform: uppercase !important;
          }

          /* Scaled Down Paragraph Text */
          .principle-cycle-2 p {
            font-size: 12px !important;
            line-height: 1.6 !important;
            margin-bottom: 10px !important;
          }

          .principle-cycle-2 p:last-child {
            margin-bottom: 0 !important;
          }

          /* Next Step + Choose Your Path - Parent Container */
          .nextstep-path-container {
            display: flex !important;
            flex-direction: column !important;
            grid-template-columns: unset !important;
            gap: 32px !important;
            padding: 0 20px !important;
          }

          /* Path Closing Wrapper - Override Desktop Grid */
          .path-closing-wrapper {
            padding: 0 !important;
          }

          /* Choose Your Path Section - Parent Wrapper */
          .path-section-container {
            padding: 0 20px !important;
          }

          /* Choose Your Path Section */
          .path-section {
            display: flex !important;
            flex-direction: column !important;
            gap: 16px !important;
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
            margin-left: 0 !important;
            margin-right: 0 !important;
          }

          /* Choose Your Path Heading */
          .path-heading {
            font-size: 9px !important;
            padding-left: 0 !important;
          }

          /* Choose Your Path Cards - 12s Vertical Sliding Animation */
          .path-cards-wrapper {
            position: relative !important;
            display: block !important;
            min-height: 180px !important;
            overflow: hidden !important;
            margin-top: 0 !important;
          }

          /* Path Card 1 - Build (0-4s) */
          .path-card-1 {
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            width: 100% !important;
            padding: 20px 18px !important;
            margin: 0 !important;
            background: #fafafa !important;
            border: 1px solid rgba(99,102,241,0.08) !important;
            border-radius: 16px !important;
            display: grid !important;
            grid-template-columns: 40px 1fr !important;
            gap: 0 16px !important;
            align-items: center !important;
            opacity: 0;
            transform: translateY(20px);
            animation: pathCard1Loop 12s cubic-bezier(0.16, 1, 0.3, 1) infinite both;
            animation-delay: 0s;
          }

          /* Path Card 2 - Rank (4-8s) */
          .path-card-2 {
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            width: 100% !important;
            padding: 20px 18px !important;
            margin: 0 !important;
            background: #fafafa !important;
            border: 1px solid rgba(99,102,241,0.08) !important;
            border-radius: 16px !important;
            display: grid !important;
            grid-template-columns: 40px 1fr !important;
            gap: 0 16px !important;
            align-items: center !important;
            opacity: 0;
            transform: translateY(20px);
            animation: pathCard2Loop 12s cubic-bezier(0.16, 1, 0.3, 1) infinite both;
            animation-delay: 4s;
          }

          /* Path Card 3 - Contribute (8-12s) */
          .path-card-3 {
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            width: 100% !important;
            padding: 20px 18px !important;
            margin: 0 !important;
            background: #fafafa !important;
            border: 1px solid rgba(99,102,241,0.08) !important;
            border-radius: 16px !important;
            display: grid !important;
            grid-template-columns: 40px 1fr !important;
            gap: 0 16px !important;
            align-items: center !important;
            opacity: 0;
            transform: translateY(20px);
            animation: pathCard3Loop 12s cubic-bezier(0.16, 1, 0.3, 1) infinite both;
            animation-delay: 8s;
          }

          /* Number Styling - Matches Desktop */
          .path-card-number {
            font-size: 13px !important;
            opacity: 0.45 !important;
          }

          /* Content Wrapper */
          .path-card-content {
            display: flex !important;
            flex-direction: column !important;
            gap: 4px !important;
          }

          /* Label - Matches Desktop */
          .path-card-label {
            margin-bottom: 4px !important;
            gap: 8px !important;
          }

          .path-card-label span {
            font-size: 10px !important;
          }

          /* Description - Matches Desktop */
          .path-card-description {
            font-size: 13px !important;
            line-height: 1.6 !important;
            margin: 0 !important;
          }

          /* Closing Declaration - Parent Wrapper */
          .closing-section-container {
            padding: 0 20px !important;
          }

          /* Closing Declaration Card - Mobile Layout */
          .closing-card {
            display: flex !important;
            flex-direction: column !important;
            grid-template-columns: unset !important;
            gap: 32px !important;
            padding: 32px 24px !important;
            align-items: flex-start !important;
            height: auto !important;
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
            margin-left: 0 !important;
            margin-right: 0 !important;
          }

          /* Top Content - Heading Section */
          .closing-top-content {
            width: 100% !important;
          }

          .closing-accent-line {
            width: 30px !important;
            margin-bottom: 20px !important;
          }

          .closing-heading-line1 {
            font-size: 18px !important;
            line-height: 1.4 !important;
            margin-bottom: 8px !important;
          }

          .closing-heading-line2 {
            font-size: 18px !important;
            line-height: 1.4 !important;
          }

          /* Bottom CTA Section - Animated */
          .closing-bottom-cta {
            width: 100% !important;
            animation: slideDownFade 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          }

          .closing-invitation {
            font-size: 13px !important;
            line-height: 1.7 !important;
            margin-bottom: 4px !important;
          }

          .closing-action-text {
            font-size: 16px !important;
            line-height: 1.35 !important;
            margin-bottom: 20px !important;
          }

          /* Buttons - Mobile Touch Targets */
          .closing-buttons {
            display: flex !important;
            flex-direction: column !important;
            gap: 12px !important;
            width: 100% !important;
          }

          .closing-buttons button,
          .closing-buttons a {
            width: 100% !important;
            min-height: 44px !important;
            justify-content: center !important;
            padding: 14px 24px !important;
            font-size: 14px !important;
          }

          /* Next Step Card - Sandwich Animation */
          .nextstep-card {
            max-width: 100% !important;
            box-sizing: border-box !important;
            overflow-x: hidden !important;
            padding: 32px 20px !important;
          }

          .nextstep-preheading {
            font-size: 8px !important;
            white-space: nowrap !important;
            margin-bottom: 20px !important;
          }

          .nextstep-heading {
            font-size: 28px !important;
            line-height: 1.2 !important;
            margin-bottom: 24px !important;
          }

          /* Animated Middle Section - Relative Wrapper */
          .nextstep-paragraphs-wrapper {
            position: relative !important;
            min-height: 140px !important;
            overflow: hidden !important;
            margin-bottom: 20px !important;
          }

          /* Paragraph 1 - Absolute Position with Left Animation */
          .nextstep-paragraph-1 {
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            width: 100% !important;
            font-size: 13px !important;
            line-height: 1.7 !important;
            margin: 0 !important;
            opacity: 0;
            animation: nextstepPara1Loop 8s cubic-bezier(0.16, 1, 0.3, 1) infinite;
          }

          /* Paragraph 2 - Absolute Position with Right Animation */
          .nextstep-paragraph-2 {
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            width: 100% !important;
            font-size: 13px !important;
            line-height: 1.7 !important;
            margin: 0 !important;
            opacity: 0;
            animation: nextstepPara2Loop 8s cubic-bezier(0.16, 1, 0.3, 1) infinite;
          }

          /* Static Bottom Quote */
          .nextstep-quote {
            border-left: 3px solid #6366f1 !important;
            padding-left: 14px !important;
          }

          .nextstep-quote p {
            font-size: 12px !important;
            line-height: 1.7 !important;
          }

          /* Hero Section */
          .vision-hero-container {
            display: flex !important;
            flex-direction: column !important;
            grid-template-columns: unset !important;
            gap: 40px !important;
            padding: 80px 32px 0 !important;
            align-items: flex-start !important;
          }

          .vision-pre-heading {
            font-size: 8px !important;
            letter-spacing: 0.24em !important;
            margin-bottom: 16px !important;
            text-align: left !important;
          }

          .vision-main-heading {
            font-size: clamp(64px, 16vw, 80px) !important;
            line-height: 0.95 !important;
            letter-spacing: -0.03em !important;
            margin: 0 0 0 0 !important;
          }

          .vision-opening-statement {
            padding-bottom: 0 !important;
            width: 100% !important;
          }

          .vision-paragraph-1 {
            font-size: 15px !important;
            line-height: 1.75 !important;
            margin: 0 0 24px 0 !important;
          }

          .vision-paragraph-2 {
            font-size: 15px !important;
            line-height: 1.75 !important;
            margin: 0 !important;
          }
        }

        /* Large Phones: max-width: 430px */
        @media (max-width: 430px) {
          /* Bento Grid Row 1 */
          .bento-grid-row-1 {
            min-height: 210px !important;
          }

          .target-card {
            padding: 18px 16px !important;
            min-height: 190px !important;
          }

          .prestige-card {
            min-height: 190px !important;
          }

          .prestige-card-image {
            height: 110px !important;
          }

          .prestige-card-overlay {
            padding: 12px 16px 14px !important;
          }

          .prestige-card-label {
            font-size: 6px !important;
            margin-bottom: 6px !important;
          }

          .prestige-card-title {
            font-size: 11.5px !important;
            line-height: 1.35 !important;
          }

          /* Hero Section */
          .vision-hero-container {
            padding: 60px 24px 0 !important;
            gap: 32px !important;
          }

          .vision-pre-heading {
            font-size: 7px !important;
            letter-spacing: 0.22em !important;
            margin-bottom: 14px !important;
          }

          .vision-main-heading {
            font-size: clamp(56px, 15vw, 72px) !important;
            line-height: 1 !important;
            letter-spacing: -0.025em !important;
          }

          .vision-paragraph-1 {
            font-size: 14px !important;
            line-height: 1.7 !important;
            margin: 0 0 20px 0 !important;
          }

          .vision-paragraph-2 {
            font-size: 14px !important;
            line-height: 1.7 !important;
          }
        }

        /* Standard Phones: max-width: 390px */
        @media (max-width: 390px) {
          /* Bento Grid Row 1 */
          .bento-grid-row-1 {
            min-height: 200px !important;
          }

          .target-card {
            padding: 16px 14px !important;
            min-height: 180px !important;
          }

          .prestige-card {
            min-height: 180px !important;
          }

          .prestige-card-image {
            height: 105px !important;
          }

          .prestige-card-overlay {
            padding: 11px 14px 13px !important;
          }

          .prestige-card-label {
            font-size: 6px !important;
            margin-bottom: 5px !important;
          }

          .prestige-card-title {
            font-size: 11px !important;
            line-height: 1.3 !important;
          }

          /* Hero Section */
          .vision-hero-container {
            padding: 50px 20px 0 !important;
            gap: 28px !important;
          }

          .vision-pre-heading {
            font-size: 7px !important;
            letter-spacing: 0.2em !important;
            margin-bottom: 12px !important;
          }

          .vision-main-heading {
            font-size: clamp(48px, 14vw, 64px) !important;
            line-height: 1.05 !important;
            letter-spacing: -0.02em !important;
          }

          .vision-paragraph-1 {
            font-size: 13px !important;
            line-height: 1.65 !important;
            margin: 0 0 18px 0 !important;
          }

          .vision-paragraph-2 {
            font-size: 13px !important;
            line-height: 1.65 !important;
          }
        }

        /* Small Phones: max-width: 375px */
        @media (max-width: 375px) {
          /* Bento Grid Row 1 */
          .bento-grid-row-1 {
            min-height: 190px !important;
          }

          .target-card {
            padding: 16px 12px !important;
            min-height: 170px !important;
          }

          .prestige-card {
            min-height: 170px !important;
          }

          .prestige-card-image {
            height: 100px !important;
          }

          .prestige-card-overlay {
            padding: 10px 12px !important;
          }

          .prestige-card-label {
            font-size: 5.5px !important;
            margin-bottom: 5px !important;
          }

          .prestige-card-title {
            font-size: 10.5px !important;
            line-height: 1.3 !important;
          }

          /* Hero Section */
          .vision-hero-container {
            padding: 48px 18px 0 !important;
            gap: 24px !important;
          }

          .vision-pre-heading {
            font-size: 6px !important;
            letter-spacing: 0.18em !important;
            margin-bottom: 10px !important;
          }

          .vision-main-heading {
            font-size: clamp(44px, 13vw, 56px) !important;
            line-height: 1.1 !important;
            letter-spacing: -0.015em !important;
          }

          .vision-line-1,
          .vision-line-2 {
            display: block !important;
          }

          .vision-paragraph-1 {
            font-size: 13px !important;
            line-height: 1.6 !important;
            margin: 0 0 16px 0 !important;
          }

          .vision-paragraph-2 {
            font-size: 13px !important;
            line-height: 1.6 !important;
          }
        }
      `}</style>

    </section>
  );
}
