"use client";

import { motion } from "framer-motion";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const frameReveal = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function GallerySection() {
  return (
    <section style={{
      padding: "6rem 1.5rem",
      background: "var(--cream)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    }}>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="gold-gradient"
        style={{
          fontFamily: "var(--font-cormorant), serif",
          fontSize: "clamp(2.2rem, 5vw, 3.2rem)",
          fontWeight: 700,
          textAlign: "center",
          marginBottom: 16,
        }}
      >
        Captured Moments
      </motion.h2>
      <div className="section-divider" style={{ marginBottom: 48 }} />

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        style={{
          display: "grid",
          gap: 16,
          width: "100%",
          maxWidth: 640,
          gridTemplateColumns: "repeat(3, 1fr)",
        }}
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={i}
            variants={frameReveal}
            style={{
              aspectRatio: "4 / 5",
              borderRadius: 14,
              border: "1.5px solid rgba(197, 165, 90, 0.3)",
              background: "linear-gradient(160deg, var(--blush) 0%, var(--ivory) 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{
              fontFamily: "var(--font-great-vibes), cursive",
              fontSize: "clamp(1.2rem, 3vw, 2rem)",
              color: "var(--gold)",
              opacity: 0.2,
              userSelect: "none",
            }}>
              M &amp; S
            </span>
          </motion.div>
        ))}
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.8 }}
        style={{
          marginTop: 32,
          fontSize: "0.85rem",
          color: "var(--rose)",
          fontStyle: "italic",
          textAlign: "center",
        }}
      >
        Wedding memories will be added here
      </motion.p>

      <style>{`
        @media (max-width: 540px) {
          section > div:nth-child(3) {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
}
