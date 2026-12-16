"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: "easeOut" as const },
  }),
};

function MapPinIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export default function VenueSection() {
  return (
    <section
      className="watercolor-bg"
      style={{
        padding: "6rem 1.5rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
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
        Venue &amp; Directions
      </motion.h2>
      <div className="section-divider" style={{ marginBottom: 48 }} />

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
        gap: 24,
        width: "100%",
        maxWidth: 720,
        marginBottom: 32,
      }}>
        {/* Utsav Hall */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="glass-card"
          style={{
            borderRadius: 20,
            padding: "2.5rem 2rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 12,
          }}
        >
          <div style={{ color: "var(--gold)", marginBottom: 4 }}><MapPinIcon /></div>
          <h3 style={{
            fontFamily: "var(--font-lora), serif",
            fontSize: "1.5rem",
            fontWeight: 600,
            color: "var(--brown)",
          }}>
            Utsav Hall
          </h3>
          <p style={{
            fontFamily: "var(--font-poppins), sans-serif",
            fontSize: "0.85rem",
            color: "var(--brown)",
            opacity: 0.65,
            lineHeight: 1.7,
          }}>
            Bhandari Farms &amp; Resort
          </p>
          <span style={{
            fontFamily: "var(--font-poppins), sans-serif",
            fontSize: "0.7rem",
            letterSpacing: 2,
            textTransform: "uppercase",
            color: "var(--rose)",
            fontWeight: 500,
          }}>
            28th December 2026
          </span>
          <a
            href="https://www.google.com/maps/search/Utsav+Hall+Bhandari+Farms+and+Resort"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              marginTop: 8,
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "10px 24px",
              borderRadius: 999,
              border: "1px solid var(--gold)",
              color: "var(--gold)",
              fontFamily: "var(--font-poppins), sans-serif",
              fontSize: "0.78rem",
              fontWeight: 500,
              textDecoration: "none",
              background: "rgba(197, 165, 90, 0.06)",
              transition: "all 0.3s ease",
            }}
          >
            Get Directions
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </a>
        </motion.div>

        {/* Amrit Bindu Lawn */}
        <motion.div
          custom={1}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="glass-card"
          style={{
            borderRadius: 20,
            padding: "2.5rem 2rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            gap: 12,
            opacity: 0.7,
          }}
        >
          <div style={{ color: "var(--rose)", opacity: 0.8 }}><MapPinIcon /></div>
          <h3 style={{
            fontFamily: "var(--font-lora), serif",
            fontSize: "1.5rem",
            fontWeight: 600,
            color: "var(--brown)",
          }}>
            Amrit Bindu Lawn
          </h3>
          <p style={{
            fontFamily: "var(--font-poppins), sans-serif",
            fontSize: "0.85rem",
            color: "var(--brown)",
            opacity: 0.65,
            lineHeight: 1.7,
          }}>
            Bhandari Farms &amp; Resort
          </p>
          <span style={{
            fontFamily: "var(--font-poppins), sans-serif",
            fontSize: "0.7rem",
            letterSpacing: 2,
            textTransform: "uppercase",
            color: "var(--lavender)",
            fontWeight: 500,
          }}>
            28th–29th December 2026
          </span>
        </motion.div>
      </div>
    </section>
  );
}
