"use client";

import { X, ChevronLeft, ChevronRight, GitMerge, ShieldCheck, Radio, LayoutGrid, TrendingUp } from "lucide-react";
import { useState, useEffect } from "react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const BRAND = "#ffd422";
const FONT = "'Barlow', sans-serif";

const sections = [
  {
    id: "devops",
    label: "DevOps & Deployment",
    questions: [
      {
        text: "Do technical bottlenecks materially slow down business decisions or market launches?",
        options: [
          { value: "3", label: "Frequently", hint: "Major delays regularly" },
          { value: "2", label: "Occasionally", hint: "Sometimes a blocker" },
          { value: "1", label: "Rarely", hint: "Minimal impact" },
          { value: "0", label: "Never", hint: "Fully unblocked" },
        ],
      },
      {
        text: "How consistent are environments across Dev, QA, UAT, Staging, and Production?",
        options: [
          { value: "0", label: "Very Inconsistent", hint: "'Works on my machine'" },
          { value: "1", label: "Partially Aligned", hint: "Some parity exists" },
          { value: "2", label: "Mostly Consistent", hint: "Minor drift only" },
          { value: "3", label: "Fully Consistent", hint: "Parity enforced" },
        ],
      },
      {
        text: "To what extent do environment-related issues impact deployment reliability?",
        options: [
          { value: "3", label: "High Impact", hint: "Frequent failures" },
          { value: "2", label: "Moderate Impact", hint: "Occasional issues" },
          { value: "1", label: "Low Impact", hint: "Rarely a problem" },
          { value: "0", label: "No Impact", hint: "Fully stable" },
        ],
      },
    ],
  },
  {
    id: "governance",
    label: "Governance & Security",
    questions: [
      {
        text: "Is incident management structured or reactionary chaos?",
        options: [
          { value: "0", label: "Reactionary", hint: "Ad hoc, firefighting" },
          { value: "1", label: "Basic Process", hint: "Some runbooks exist" },
          { value: "2", label: "Structured", hint: "Clear playbooks" },
          { value: "3", label: "Fully Automated", hint: "Self-healing systems" },
        ],
      },
      {
        text: "Are SLAs and SLOs clearly defined for all critical services and actively monitored in real time?",
        options: [
          { value: "0", label: "Not Defined", hint: "No SLAs in place" },
          { value: "1", label: "Partially Defined", hint: "Some services covered" },
          { value: "2", label: "Defined, Not Monitored", hint: "Docs exist, gaps in alerts" },
          { value: "3", label: "Fully Monitored", hint: "Real-time dashboards" },
        ],
      },
      {
        text: "Are security, compliance, and reliability requirements built into platform workflows?",
        options: [
          { value: "0", label: "Manual & Ad Hoc", hint: "Checked after the fact" },
          { value: "1", label: "Partially Embedded", hint: "Some automation" },
          { value: "2", label: "Mostly Automated", hint: "Baked into pipelines" },
          { value: "3", label: "Fully Integrated", hint: "Policy-as-code enforced" },
        ],
      },
      {
        text: "Is platform usage measured and governed over time?",
        options: [
          { value: "0", label: "Not Tracked", hint: "No visibility" },
          { value: "1", label: "Basic Logging", hint: "Logs exist, not acted on" },
          { value: "2", label: "Measured", hint: "Metrics collected regularly" },
          { value: "3", label: "Actively Governed", hint: "Data drives decisions" },
        ],
      },
    ],
  },
  {
    id: "observability",
    label: "Observability",
    questions: [
      {
        text: "Are performance metrics directly linked to customer experience, not just internal dashboards?",
        options: [
          { value: "0", label: "Internal Only", hint: "No customer correlation" },
          { value: "1", label: "Loosely Linked", hint: "Some overlap" },
          { value: "2", label: "Mostly Correlated", hint: "Key flows tracked" },
          { value: "3", label: "Fully Correlated", hint: "CX-driven observability" },
        ],
      },
      {
        text: "Are incidents detected early enough to act before customer impact occurs?",
        options: [
          { value: "0", label: "Customers Tell Us", hint: "Reactive detection" },
          { value: "1", label: "After Impact Starts", hint: "Late alerts" },
          { value: "2", label: "Near Real-Time", hint: "Usually before escalation" },
          { value: "3", label: "Proactively", hint: "Predicted before impact" },
        ],
      },
      {
        text: "Do the same incidents tend to repeat after being resolved?",
        options: [
          { value: "3", label: "Frequently", hint: "No root cause fix" },
          { value: "2", label: "Sometimes", hint: "Recurring patterns" },
          { value: "1", label: "Rarely", hint: "Good post-mortems" },
          { value: "0", label: "Never", hint: "Systemic fixes applied" },
        ],
      },
    ],
  },
  {
    id: "selfservice",
    label: "Self-Service Portals",
    questions: [
      {
        text: "Do you have golden paths and self-service for developers?",
        options: [
          { value: "0", label: "None", hint: "Everything is manual" },
          { value: "1", label: "Limited", hint: "A few scripts/wikis" },
          { value: "2", label: "Partial", hint: "Some golden paths exist" },
          { value: "3", label: "Comprehensive", hint: "Full IDP in place" },
        ],
      },
      {
        text: "How dependent are teams on individuals or manual intervention to get work done?",
        options: [
          { value: "3", label: "Highly Dependent", hint: "Key-person bottlenecks" },
          { value: "2", label: "Moderately", hint: "Some manual steps" },
          { value: "1", label: "Slightly", hint: "Mostly automated" },
          { value: "0", label: "Not at All", hint: "Fully self-service" },
        ],
      },
      {
        text: "How dependent are critical systems on a single engineer or a small team?",
        options: [
          { value: "3", label: "Single Point of Failure", hint: "Bus factor = 1" },
          { value: "2", label: "Small Team Only", hint: "2–3 people know the system" },
          { value: "1", label: "Documented Well", hint: "Knowledge is spread" },
          { value: "0", label: "Fully Distributed", hint: "Anyone can operate it" },
        ],
      },
    ],
  },
  {
    id: "cost",
    label: "Cost, Scale & Continuity",
    questions: [
      {
        text: "Are infrastructure resources right-sized for current demand?",
        options: [
          { value: "0", label: "Severely Over/Under", hint: "Major waste or shortfall" },
          { value: "1", label: "Roughly Sized", hint: "Approximate estimates" },
          { value: "2", label: "Mostly Right-Sized", hint: "Regular reviews done" },
          { value: "3", label: "Optimally Sized", hint: "Auto-scaling in place" },
        ],
      },
      {
        text: "Is cloud spend predictable or a recurring surprise?",
        options: [
          { value: "0", label: "Always a Surprise", hint: "No forecasting" },
          { value: "1", label: "Often Unexpected", hint: "Budget overruns happen" },
          { value: "2", label: "Mostly Predictable", hint: "Some variance" },
          { value: "3", label: "Fully Predictable", hint: "FinOps practices in place" },
        ],
      },
      {
        text: "When Disaster Recovery is tested, does it result in real improvements?",
        options: [
          { value: "0", label: "Never Tested", hint: "DR is theoretical" },
          { value: "1", label: "Tested, Not Improved", hint: "Tests pass, no action" },
          { value: "2", label: "Sometimes Improved", hint: "Occasional follow-through" },
          { value: "3", label: "Always Improved", hint: "Continuous DR maturity" },
        ],
      },
    ],
  },
];

const totalQuestions = sections.reduce((sum, s) => sum + s.questions.length, 0);

function SectionIcon({ id, size = 16, color = "currentColor" }: { id: string; size?: number; color?: string }) {
  const props = { size, color, strokeWidth: 1.8 };
  switch (id) {
    case "devops":        return <GitMerge {...props} />;
    case "governance":    return <ShieldCheck {...props} />;
    case "observability": return <Radio {...props} />;
    case "selfservice":   return <LayoutGrid {...props} />;
    case "cost":          return <TrendingUp {...props} />;
    default:              return null;
  }
}

function sectionScore(sectionIdx: number, answers: Record<string, string>, questionCount: number): number {
  const maxPerQ = 3;
  const total = questionCount * maxPerQ;
  const earned = Array.from({ length: questionCount }, (_, qi) =>
    parseInt(answers[`${sectionIdx}-${qi}`] || "0", 10)
  ).reduce((a, b) => a + b, 0);
  return Math.round((earned / total) * 100);
}

function scoreColor(pct: number) {
  if (pct >= 70) return "#22C55E";
  if (pct >= 40) return BRAND;
  return "#EF4444";
}

const baseInputStyle: React.CSSProperties = {
  width: "100%",
  padding: "11px 14px",
  borderRadius: "10px",
  border: "1px solid rgba(255,255,255,0.15)",
  background: "rgba(255,255,255,0.06)",
  color: "#ffffff",
  fontSize: "0.9rem",
  fontFamily: FONT,
  fontWeight: 400,
  outline: "none",
  transition: "border-color 0.2s, background 0.2s",
  boxSizing: "border-box" as const,
};

export default function ContactPopup({ isOpen, onClose }: Props) {
  const [sectionIndex, setSectionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [phase, setPhase] = useState<"assessment" | "contact" | "success" | "error">("assessment");
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", subject: "", message: "" });
  const [visible, setVisible] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) setTimeout(() => setVisible(true), 10);
    else {
      setVisible(false);
      // Reset state when closed
      setTimeout(() => {
        setSectionIndex(0);
        setAnswers({});
        setPhase("assessment");
        setForm({ firstName: "", lastName: "", email: "", phone: "", subject: "", message: "" });
      }, 300);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!isOpen) return null;

  const currentSection = sections[sectionIndex];
  const allAnsweredInSection = currentSection.questions.every((_, qi) => answers[`${sectionIndex}-${qi}`] !== undefined);
  const totalAnswered = Object.keys(answers).length;
  const progressPct = (totalAnswered / totalQuestions) * 100;

  // Build scores array for email
  const buildScores = () =>
    sections.map((s, i) => {
      const pct = sectionScore(i, answers, s.questions.length);
      return { label: s.label, pct, color: scoreColor(pct) };
    });

  const handleAnswer = (qi: number, value: string) => {
    setAnswers((prev) => ({ ...prev, [`${sectionIndex}-${qi}`]: value }));
  };

  const goNext = () => {
    if (sectionIndex < sections.length - 1) setSectionIndex((i) => i + 1);
    else setPhase("contact");
  };

  const goBack = () => {
    if (phase === "contact") setPhase("assessment");
    else if (sectionIndex > 0) setSectionIndex((i) => i - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          answers,
          scores: buildScores(),
        }),
      });

      const data = await res.json();

      if (data.success) {
        setPhase("success");
      } else {
        setPhase("error");
      }
    } catch {
      setPhase("error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Barlow:wght@300;400;500;600;700;800&display=swap');`}</style>

      <div
        onClick={onClose}
        style={{
          position: "fixed", inset: 0, zIndex: 9999,
          display: "flex", alignItems: "center", justifyContent: "center",
          backgroundColor: "rgba(0,0,0,0.88)", backdropFilter: "blur(10px)",
          padding: "16px",
          transition: "opacity 0.3s ease",
          opacity: visible ? 1 : 0,
          fontFamily: FONT,
        }}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            position: "relative", width: "100%", maxWidth: "660px",
            background: "linear-gradient(150deg, #0d0d0d 0%, #131313 60%, #0f0f0f 100%)",
            border: `1px solid rgba(255,212,34,0.2)`,
            borderRadius: "22px",
            boxShadow: `0 0 70px rgba(255,212,34,0.06), 0 32px 80px rgba(0,0,0,0.75)`,
            overflow: "hidden",
            transform: visible ? "scale(1) translateY(0)" : "scale(0.95) translateY(24px)",
            transition: "transform 0.38s cubic-bezier(0.34,1.56,0.64,1), opacity 0.3s ease",
            opacity: visible ? 1 : 0,
            maxHeight: "92vh",
            display: "flex", flexDirection: "column",
            fontFamily: FONT,
          }}
        >
          {/* Gold top stripe */}
          <div style={{ flexShrink: 0, height: "3px", background: `linear-gradient(90deg, transparent, ${BRAND}, #fff6a0, ${BRAND}, transparent)` }} />

          {/* Close */}
          <button onClick={onClose} style={{
            position: "absolute", top: "15px", right: "18px", zIndex: 10,
            background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: "50%", width: "32px", height: "32px",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", color: "rgba(255,255,255,0.6)", transition: "all 0.2s",
          }}
            onMouseEnter={(e) => { const b = e.currentTarget as HTMLButtonElement; b.style.background = "rgba(255,255,255,0.14)"; b.style.color = "white"; }}
            onMouseLeave={(e) => { const b = e.currentTarget as HTMLButtonElement; b.style.background = "rgba(255,255,255,0.06)"; b.style.color = "rgba(255,255,255,0.6)"; }}
          >
            <X size={14} />
          </button>

          {/* ── ASSESSMENT ── */}
          {phase === "assessment" && (
            <div style={{ display: "flex", flexDirection: "column", overflow: "hidden", flex: 1 }}>
              <div style={{ flexShrink: 0, padding: "20px 28px 0" }}>
                <h1 style={{ color: "#ffffff", fontSize: "1.45rem", fontWeight: 700, fontFamily: FONT, margin: "0 0 4px", lineHeight: 1.25, letterSpacing: "-0.01em", paddingRight: "36px" }}>
                  Is your Cloud Platform Ready for the<br />
                  <span style={{ color: BRAND }}>Next Stage of Scale?</span>
                </h1>
                <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.85rem", fontFamily: FONT, fontWeight: 400, margin: "0 0 14px" }}>
                  Answer honestly — this takes about 3 minutes.
                </p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                  <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.75rem", fontFamily: FONT, fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase" }}>Progress</span>
                  <span style={{ color: BRAND, fontSize: "0.8rem", fontFamily: FONT, fontWeight: 600 }}>{totalAnswered}/{totalQuestions} answered</span>
                </div>
                <div style={{ height: "3px", background: "rgba(255,255,255,0.08)", borderRadius: "2px", overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${progressPct}%`, background: `linear-gradient(90deg, ${BRAND}, #fff176)`, borderRadius: "2px", transition: "width 0.4s ease" }} />
                </div>
                <div style={{ display: "flex", gap: "6px", marginTop: "14px", overflowX: "auto", paddingBottom: "4px" }}>
                  {sections.map((s, i) => {
                    const done = s.questions.every((_, qi) => answers[`${i}-${qi}`] !== undefined);
                    const active = i === sectionIndex;
                    return (
                      <button key={i} onClick={() => setSectionIndex(i)} style={{
                        flexShrink: 0, padding: "5px 13px", borderRadius: "20px",
                        border: `1px solid ${active ? BRAND : done ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.12)"}`,
                        background: active ? `rgba(255,212,34,0.12)` : done ? "rgba(255,255,255,0.04)" : "transparent",
                        color: active ? BRAND : done ? "rgba(255,255,255,0.65)" : "rgba(255,255,255,0.4)",
                        fontSize: "0.72rem", cursor: "pointer", fontFamily: FONT, fontWeight: active ? 600 : 500,
                        display: "flex", alignItems: "center", gap: "5px", transition: "all 0.2s",
                      }}>
                        {done ? <span style={{ color: "#22C55E", fontSize: "0.65rem" }}>✓</span> : <SectionIcon id={s.id} size={11} color={active ? BRAND : "rgba(255,255,255,0.4)"} />}
                        {s.label.split(" ")[0]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div style={{ flexShrink: 0, padding: "14px 28px 4px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div style={{ width: "36px", height: "36px", borderRadius: "9px", background: "rgba(255,212,34,0.1)", border: `1px solid rgba(255,212,34,0.2)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <SectionIcon id={currentSection.id} size={17} color={BRAND} />
                  </div>
                  <div>
                    <h2 style={{ color: "#ffffff", fontSize: "1rem", fontWeight: 700, fontFamily: FONT, margin: 0 }}>{currentSection.label}</h2>
                    <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.75rem", fontFamily: FONT, fontWeight: 400, margin: 0 }}>
                      Section {sectionIndex + 1} of {sections.length} · {currentSection.questions.length} questions
                    </p>
                  </div>
                </div>
              </div>

              <div style={{ flex: 1, overflowY: "auto", padding: "10px 28px 4px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {currentSection.questions.map((q, qi) => {
                    const key = `${sectionIndex}-${qi}`;
                    const selected = answers[key];
                    const isAnswered = selected !== undefined;
                    return (
                      <div key={qi} style={{
                        background: isAnswered ? "rgba(255,212,34,0.04)" : "rgba(255,255,255,0.03)",
                        border: `1px solid ${isAnswered ? "rgba(255,212,34,0.18)" : "rgba(255,255,255,0.09)"}`,
                        borderRadius: "12px", padding: "14px 16px", transition: "border-color 0.25s, background 0.25s",
                      }}>
                        <p style={{ color: "#e8e8e8", fontSize: "0.88rem", fontFamily: FONT, fontWeight: 500, lineHeight: "1.55", margin: "0 0 12px" }}>
                          <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "20px", height: "20px", borderRadius: "5px", background: isAnswered ? `rgba(255,212,34,0.15)` : "rgba(255,255,255,0.08)", color: isAnswered ? BRAND : "rgba(255,255,255,0.55)", fontSize: "0.68rem", fontWeight: 700, marginRight: "8px", verticalAlign: "middle", flexShrink: 0 }}>
                            {qi + 1}
                          </span>
                          {q.text}
                        </p>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "7px" }}>
                          {q.options.map((opt) => {
                            const isSelected = selected === opt.value;
                            return (
                              <button key={opt.value} onClick={() => handleAnswer(qi, opt.value)} style={{
                                padding: "9px 12px", borderRadius: "9px",
                                border: `1px solid ${isSelected ? BRAND : "rgba(255,255,255,0.12)"}`,
                                background: isSelected ? `rgba(255,212,34,0.12)` : "rgba(255,255,255,0.03)",
                                cursor: "pointer", textAlign: "left", transition: "all 0.18s ease",
                                display: "flex", flexDirection: "column", gap: "2px",
                              }}
                                onMouseEnter={(e) => { if (!isSelected) { const b = e.currentTarget as HTMLButtonElement; b.style.borderColor = `rgba(255,212,34,0.4)`; b.style.background = "rgba(255,255,255,0.06)"; } }}
                                onMouseLeave={(e) => { if (!isSelected) { const b = e.currentTarget as HTMLButtonElement; b.style.borderColor = "rgba(255,255,255,0.12)"; b.style.background = "rgba(255,255,255,0.03)"; } }}
                              >
                                <span style={{ fontSize: "0.8rem", fontFamily: FONT, fontWeight: isSelected ? 700 : 500, color: isSelected ? BRAND : "#d4d4d4", display: "flex", alignItems: "center", gap: "5px" }}>
                                  {isSelected && <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: BRAND, flexShrink: 0, display: "inline-block" }} />}
                                  {opt.label}
                                </span>
                                <span style={{ fontSize: "0.7rem", fontFamily: FONT, fontWeight: 400, color: isSelected ? `rgba(255,212,34,0.6)` : "rgba(255,255,255,0.38)" }}>{opt.hint}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div style={{ flexShrink: 0, padding: "12px 28px 22px" }}>
                {!allAnsweredInSection && (
                  <p style={{ textAlign: "center", color: "rgba(255,255,255,0.35)", fontSize: "0.75rem", fontFamily: FONT, fontWeight: 400, marginBottom: "10px" }}>
                    Select an answer for each question to continue
                  </p>
                )}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <button onClick={goBack} disabled={sectionIndex === 0} style={{
                    display: "flex", alignItems: "center", gap: "5px", padding: "9px 18px", borderRadius: "50px",
                    border: "1px solid rgba(255,255,255,0.15)", background: "transparent",
                    color: sectionIndex === 0 ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.7)",
                    fontSize: "0.82rem", fontFamily: FONT, fontWeight: 500,
                    cursor: sectionIndex === 0 ? "not-allowed" : "pointer", transition: "all 0.2s",
                  }}>
                    <ChevronLeft size={14} /> Back
                  </button>
                  <button onClick={goNext} disabled={!allAnsweredInSection} style={{
                    display: "flex", alignItems: "center", gap: "6px", padding: "10px 26px", borderRadius: "50px", border: "none",
                    background: allAnsweredInSection ? `linear-gradient(135deg, ${BRAND}, #fff176)` : "rgba(255,255,255,0.07)",
                    color: allAnsweredInSection ? "#000000" : "rgba(255,255,255,0.25)",
                    fontSize: "0.88rem", fontWeight: 700, fontFamily: FONT,
                    cursor: allAnsweredInSection ? "pointer" : "not-allowed",
                    transition: "all 0.25s ease",
                    boxShadow: allAnsweredInSection ? `0 4px 22px rgba(255,212,34,0.28)` : "none",
                  }}
                    onMouseEnter={(e) => { if (allAnsweredInSection) { const b = e.currentTarget as HTMLButtonElement; b.style.transform = "translateY(-1px)"; b.style.boxShadow = `0 7px 28px rgba(255,212,34,0.45)`; } }}
                    onMouseLeave={(e) => { if (allAnsweredInSection) { const b = e.currentTarget as HTMLButtonElement; b.style.transform = "translateY(0)"; b.style.boxShadow = `0 4px 22px rgba(255,212,34,0.28)`; } }}
                  >
                    {sectionIndex === sections.length - 1 ? "See My Results" : "Next Section"} <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ── CONTACT PHASE ── */}
          {phase === "contact" && (
            <div style={{ overflowY: "auto", flex: 1, padding: "22px 28px 28px" }}>
              <button onClick={goBack} style={{
                display: "flex", alignItems: "center", gap: "4px", background: "none", border: "none",
                color: "rgba(255,255,255,0.5)", fontSize: "0.8rem", fontFamily: FONT, fontWeight: 500,
                cursor: "pointer", marginBottom: "16px", padding: 0, transition: "color 0.2s",
              }}
                onMouseEnter={(e) => (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.85)"}
                onMouseLeave={(e) => (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.5)"}
              >
                <ChevronLeft size={13} /> Back to Assessment
              </button>

              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.72rem", fontFamily: FONT, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "10px" }}>
                Your Readiness Scores
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "22px" }}>
                {sections.map((s, i) => {
                  const pct = sectionScore(i, answers, s.questions.length);
                  const c = scoreColor(pct);
                  return (
                    <div key={i} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px", padding: "11px 13px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                        <span style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.75rem", fontFamily: FONT, fontWeight: 500, display: "flex", alignItems: "center", gap: "5px" }}>
                          <SectionIcon id={s.id} size={11} color="rgba(255,255,255,0.55)" /> {s.label}
                        </span>
                        <span style={{ color: c, fontSize: "0.8rem", fontWeight: 700, fontFamily: FONT }}>{pct}%</span>
                      </div>
                      <div style={{ height: "3px", background: "rgba(255,255,255,0.08)", borderRadius: "2px", overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${pct}%`, background: c, borderRadius: "2px", transition: "width 0.6s ease 0.1s" }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "20px" }}>
                <h2 style={{ color: "#ffffff", fontSize: "1rem", fontWeight: 700, fontFamily: FONT, margin: "0 0 4px" }}>
                  Talk to our Cloud Experts
                </h2>
                <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.82rem", fontFamily: FONT, fontWeight: 400, margin: "0 0 18px" }}>
                  We&apos;ll review your results and reach out with tailored recommendations.
                </p>

                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                    {["firstName", "lastName"].map((field) => (
                      <input key={field} name={field} placeholder={field === "firstName" ? "First Name" : "Last Name"}
                        required value={form[field as keyof typeof form]}
                        onChange={(e) => setForm({ ...form, [field]: e.target.value })} style={baseInputStyle}
                        onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = `rgba(255,212,34,0.5)`; (e.target as HTMLInputElement).style.background = "rgba(255,212,34,0.05)"; }}
                        onBlur={(e) => { (e.target as HTMLInputElement).style.borderColor = "rgba(255,255,255,0.15)"; (e.target as HTMLInputElement).style.background = "rgba(255,255,255,0.06)"; }}
                      />
                    ))}
                  </div>
                  {[
                    { name: "email", placeholder: "Email", type: "email" },
                    { name: "phone", placeholder: "Phone Number", type: "tel" },
                    { name: "subject", placeholder: "Subject", type: "text" },
                  ].map((f) => (
                    <input key={f.name} name={f.name} placeholder={f.placeholder} type={f.type}
                      required={f.name === "email"} value={form[f.name as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [f.name]: e.target.value })} style={baseInputStyle}
                      onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = `rgba(255,212,34,0.5)`; (e.target as HTMLInputElement).style.background = "rgba(255,212,34,0.05)"; }}
                      onBlur={(e) => { (e.target as HTMLInputElement).style.borderColor = "rgba(255,255,255,0.15)"; (e.target as HTMLInputElement).style.background = "rgba(255,255,255,0.06)"; }}
                    />
                  ))}
                  <textarea name="message" placeholder="Tell us about your cloud challenges..." rows={3}
                    value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                    style={{ ...baseInputStyle, resize: "none", lineHeight: "1.5" }}
                    onFocus={(e) => { (e.target as HTMLTextAreaElement).style.borderColor = `rgba(255,212,34,0.5)`; (e.target as HTMLTextAreaElement).style.background = "rgba(255,212,34,0.05)"; }}
                    onBlur={(e) => { (e.target as HTMLTextAreaElement).style.borderColor = "rgba(255,255,255,0.15)"; (e.target as HTMLTextAreaElement).style.background = "rgba(255,255,255,0.06)"; }}
                  />

                  <button type="submit" disabled={submitting} style={{
                    marginTop: "4px", padding: "13px", borderRadius: "50px", border: "none",
                    background: submitting ? "rgba(255,255,255,0.1)" : `linear-gradient(135deg, ${BRAND}, #fff176)`,
                    color: submitting ? "rgba(255,255,255,0.4)" : "#000000",
                    fontSize: "0.9rem", fontWeight: 700, fontFamily: FONT,
                    cursor: submitting ? "not-allowed" : "pointer", letterSpacing: "0.02em",
                    boxShadow: submitting ? "none" : `0 4px 24px rgba(255,212,34,0.3)`,
                    transition: "all 0.2s ease",
                    display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                  }}
                    onMouseEnter={(e) => { if (!submitting) { const b = e.currentTarget as HTMLButtonElement; b.style.transform = "translateY(-1px)"; b.style.boxShadow = `0 7px 30px rgba(255,212,34,0.48)`; } }}
                    onMouseLeave={(e) => { if (!submitting) { const b = e.currentTarget as HTMLButtonElement; b.style.transform = "translateY(0)"; b.style.boxShadow = `0 4px 24px rgba(255,212,34,0.3)`; } }}
                  >
                    {submitting ? (
                      <>
                        <span style={{
                          width: "16px", height: "16px", border: "2px solid rgba(255,255,255,0.3)",
                          borderTopColor: "rgba(255,255,255,0.8)", borderRadius: "50%",
                          display: "inline-block", animation: "spin 0.7s linear infinite",
                        }} />
                        Sending...
                      </>
                    ) : (
                      "Submit Assessment & Connect →"
                    )}
                  </button>

                  <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                </form>
              </div>
            </div>
          )}

          {/* ── SUCCESS ── */}
          {phase === "success" && (
            <div style={{ flex: 1, padding: "64px 40px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
              <div style={{ width: "68px", height: "68px", borderRadius: "50%", background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)", display: "flex", alignItems: "center", justifyContent: "center", color: "#22C55E", fontSize: "28px", boxShadow: "0 0 34px rgba(34,197,94,0.15)" }}>✓</div>
              <h2 style={{ color: "#ffffff", fontSize: "1.3rem", fontWeight: 700, fontFamily: FONT, margin: 0 }}>Assessment Submitted!</h2>
              <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.88rem", fontFamily: FONT, fontWeight: 400, maxWidth: "340px", lineHeight: "1.65", margin: 0 }}>
                We&apos;ve sent a confirmation to <strong style={{ color: BRAND }}>{form.email}</strong>. Our cloud experts will review your responses and reach out within <strong style={{ color: BRAND }}>1 business day</strong>.
              </p>
              <button onClick={onClose} style={{
                marginTop: "8px", padding: "10px 32px", borderRadius: "50px",
                border: `1px solid rgba(255,212,34,0.4)`, background: "transparent",
                color: BRAND, fontSize: "0.85rem", fontFamily: FONT, fontWeight: 600,
                cursor: "pointer", transition: "all 0.2s",
              }}
                onMouseEnter={(e) => (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,212,34,0.08)"}
                onMouseLeave={(e) => (e.currentTarget as HTMLButtonElement).style.background = "transparent"}
              >
                Close
              </button>
            </div>
          )}

          {/* ── ERROR ── */}
          {phase === "error" && (
            <div style={{ flex: 1, padding: "64px 40px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
              <div style={{ width: "68px", height: "68px", borderRadius: "50%", background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", display: "flex", alignItems: "center", justifyContent: "center", color: "#EF4444", fontSize: "28px", boxShadow: "0 0 34px rgba(239,68,68,0.15)" }}>✕</div>
              <h2 style={{ color: "#ffffff", fontSize: "1.3rem", fontWeight: 700, fontFamily: FONT, margin: 0 }}>Something went wrong</h2>
              <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.88rem", fontFamily: FONT, fontWeight: 400, maxWidth: "320px", lineHeight: "1.65", margin: 0 }}>
                We couldn&apos;t send your assessment. Please try again or email us directly at <a href="mailto:info@nerdience.com" style={{ color: BRAND, textDecoration: "none" }}>info@nerdience.com</a>
              </p>
              <button onClick={() => setPhase("contact")} style={{
                marginTop: "8px", padding: "10px 28px", borderRadius: "50px",
                border: `1px solid rgba(255,212,34,0.4)`, background: "transparent",
                color: BRAND, fontSize: "0.85rem", fontFamily: FONT, fontWeight: 600,
                cursor: "pointer", transition: "all 0.2s",
              }}
                onMouseEnter={(e) => (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,212,34,0.08)"}
                onMouseLeave={(e) => (e.currentTarget as HTMLButtonElement).style.background = "transparent"}
              >
                ← Try Again
              </button>
            </div>
          )}

          <div style={{ position: "absolute", bottom: 0, right: 0, width: "120px", height: "120px", background: `radial-gradient(circle at bottom right, rgba(255,212,34,0.04), transparent 70%)`, pointerEvents: "none" }} />
        </div>
      </div>
    </>
  );
}