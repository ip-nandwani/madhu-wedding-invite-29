"use client";

import { motion } from "framer-motion";

export default function VenueSectionSimple() {
  return (
    <section className="watercolor-bg" style={{ minHeight: "100svh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "clamp(24px, 5svh, 48px) 20px max(72px, env(safe-area-inset-bottom))" }}>
      <motion.h2 initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="gold-gradient" style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "clamp(2.1rem, 7vw, 3.2rem)", textAlign: "center", marginBottom: 32 }}>Venue &amp; Directions</motion.h2>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card"
        style={{
          width: "min(420px, 100%)",
          borderRadius: 20,
          padding: "clamp(28px, 6vw, 44px) 24px",
          textAlign: "center",
        }}
      >
        <h3 style={{ fontFamily: "var(--font-lora), serif", color: "#7A1F2B", fontSize: "clamp(1.35rem, 5vw, 1.8rem)" }}>
          Bhandari Farms &amp; Resort
        </h3>
        <p style={{ marginTop: 12, color: "#6B3F2A", opacity: 0.68, fontSize: 13 }}>The Grand Onex &middot; Reception Venue</p>
        <p style={{ marginTop: 8, color: "#7A1F2B", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase" }}>29th December 2026</p>
        <a
          href="https://maps.app.goo.gl/DrUDgMZxAEhxD5ZR6"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            marginTop: 24,
            minWidth: 170,
            height: 52,
            borderRadius: 999,
            border: "1px solid rgba(197,165,90,0.75)",
            background: "linear-gradient(135deg, #872638 0%, #5F1724 72%, #3F1018 100%)",
            color: "#FFF9EA",
            textDecoration: "none",
            fontFamily: "var(--font-cinzel), serif",
            fontSize: 12,
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          Get Directions
        </a>
      </motion.div>
    </section>
  );
}
