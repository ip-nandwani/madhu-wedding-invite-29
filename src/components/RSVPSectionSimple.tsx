"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import coupleCaricature from "@/app/rsvp image caricature.png";

export default function RSVPSectionSimple() {
  const [formOpen, setFormOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      className="watercolor-bg"
      style={{
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        padding: "clamp(24px, 5svh, 48px) 20px max(72px, env(safe-area-inset-bottom))",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.8 }}
        style={{
          width: "min(390px, 82vw)",
          maxHeight: "72svh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
          <div
            style={{
              width: "min(300px, 72vw)",
              height: "min(42svh, 390px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
              WebkitMaskImage: "radial-gradient(ellipse 70% 80% at center, #000 68%, transparent 100%)",
              maskImage: "radial-gradient(ellipse 70% 80% at center, #000 68%, transparent 100%)",
              mixBlendMode: "multiply",
            }}
          >
            <Image
              src={coupleCaricature}
              alt="Illustrated portrait of Madhu and Surendra turning back together"
              width={1024}
              height={1536}
              priority
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                objectPosition: "center 58%",
                display: "block",
              }}
            />
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          style={{
            marginTop: "clamp(12px, 2svh, 22px)",
            fontFamily: "var(--font-great-vibes), cursive",
            fontSize: "clamp(1.8rem, 7vw, 2.8rem)",
            lineHeight: 1.1,
            color: "#7A1F2B",
            textAlign: "center",
          }}
        >
          Honor us with your presence?
        </motion.p>

        <motion.button
          type="button"
          onClick={() => setFormOpen(true)}
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          style={{
            marginTop: "clamp(20px, 3svh, 30px)",
            minWidth: 150,
            height: 58,
            borderRadius: 999,
            border: "none",
            background: "linear-gradient(135deg, #872638 0%, #5F1724 72%, #3F1018 100%)",
            color: "#FFF9EA",
            fontFamily: "var(--font-cinzel), serif",
            fontSize: 16,
            letterSpacing: 5,
            textTransform: "uppercase",
            cursor: "pointer",
            boxShadow: "0 12px 32px rgba(63,16,24,0.22)",
          }}
        >
          RSVP
        </motion.button>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          style={{
            marginTop: 20,
            fontFamily: "var(--font-cinzel), serif",
            fontSize: "clamp(0.72rem, 2.3vw, 0.88rem)",
            color: "#7A1F2B",
            letterSpacing: 1,
            textAlign: "center",
            lineHeight: 1.5,
          }}
        >
          Best compliments from: Surendra, Madhu and family
        </motion.p>
      </motion.div>

      <AnimatePresence>
        {formOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFormOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 80,
              background: "rgba(63,16,24,0.42)",
              backdropFilter: "blur(10px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 20,
            }}
          >
            <motion.div
              initial={{ y: 30, scale: 0.96, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 30, scale: 0.96, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
              style={{
                width: "min(420px, 100%)",
                maxHeight: "82svh",
                overflowY: "auto",
                borderRadius: 24,
                background: "#FFFDF7",
                border: "1px solid rgba(197,165,90,0.38)",
                boxShadow: "0 24px 70px rgba(63,16,24,0.25)",
                padding: "28px 22px",
              }}
            >
              {submitted ? (
                <div style={{ textAlign: "center", padding: "18px 8px" }}>
                  <p style={{ fontFamily: "var(--font-great-vibes), cursive", fontSize: 34, color: "#7A1F2B" }}>Thank you!</p>
                  <p style={{ marginTop: 12, color: "#6B3F2A", fontSize: 14 }}>We can’t wait to celebrate with you.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                    <h2 style={{ fontFamily: "var(--font-cormorant), serif", fontSize: 28, color: "#7A1F2B" }}>RSVP</h2>
                    <button type="button" onClick={() => setFormOpen(false)} style={{ border: "none", background: "transparent", fontSize: 22, color: "#7A1F2B", cursor: "pointer" }} aria-label="Close RSVP form">×</button>
                  </div>
                  {[
                    ["name", "Full Name"],
                    ["phone", "Phone / WhatsApp"],
                    ["guests", "Number of Guests"],
                  ].map(([key, label]) => (
                    <label key={key} style={{ display: "block", marginBottom: 16, color: "#6B3F2A", fontSize: 12, letterSpacing: 1 }}>
                      {label}
                      <input
                        name={key}
                        type={key === "phone" ? "tel" : key === "guests" ? "number" : "text"}
                        min={key === "guests" ? 1 : undefined}
                        required
                        style={{ width: "100%", marginTop: 8, padding: "12px 10px", borderRadius: 8, border: "1px solid rgba(197,165,90,0.45)", background: "#FFF", color: "#6B3F2A", outline: "none" }}
                      />
                    </label>
                  ))}
                  <label style={{ display: "block", marginBottom: 18, color: "#6B3F2A", fontSize: 12, letterSpacing: 1 }}>
                    Message for the Couple
                    <textarea rows={3} style={{ width: "100%", marginTop: 8, padding: "12px 10px", borderRadius: 8, border: "1px solid rgba(197,165,90,0.45)", background: "#FFF", color: "#6B3F2A", outline: "none", resize: "vertical" }} />
                  </label>
                  <button type="submit" style={{ width: "100%", height: 52, borderRadius: 999, border: "none", background: "linear-gradient(135deg, #872638, #5F1724)", color: "#FFF9EA", fontFamily: "var(--font-cinzel), serif", letterSpacing: 3, cursor: "pointer" }}>Submit RSVP</button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
