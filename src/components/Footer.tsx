"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer
      style={{
        minHeight: "100svh",
        height: "100svh",
        background: "var(--ivory)",
        padding: "clamp(24px, 5svh, 48px) 20px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        textAlign: "center",
      }}
    >
      <div />

      <motion.span
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        style={{
          fontFamily: "var(--font-pinyon), cursive",
          fontSize: "clamp(2.8rem, 9vw, 5rem)",
          color: "var(--gold)",
          lineHeight: 1,
        }}
      >
        #MadhuKaSur
      </motion.span>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.35, duration: 0.7 }}
        style={{
          marginBottom: "env(safe-area-inset-bottom)",
          fontFamily: "var(--font-poppins), sans-serif",
          fontSize: "clamp(0.72rem, 2.4vw, 0.88rem)",
          color: "var(--brown)",
          opacity: 0.72,
        }}
      >
        Made with love by Dulhan ka Bhai ❤️
      </motion.p>
    </footer>
  );
}
