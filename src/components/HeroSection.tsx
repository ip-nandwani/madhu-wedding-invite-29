"use client";

import { motion } from "framer-motion";

function MandalaPattern() {
  const petals = 12;
  const layers = [
    { r: 80, count: 12 },
    { r: 60, count: 8 },
    { r: 40, count: 6 },
  ];

  return (
    <svg
      viewBox="0 0 200 200"
      className="animate-spin-slow absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] md:w-[600px] md:h-[600px] opacity-[0.08] pointer-events-none"
      fill="none"
      stroke="#C5A55A"
      strokeWidth="0.4"
    >
      <circle cx="100" cy="100" r="90" />
      <circle cx="100" cy="100" r="70" />
      <circle cx="100" cy="100" r="50" />
      <circle cx="100" cy="100" r="30" />
      {layers.map((layer, li) =>
        Array.from({ length: layer.count }).map((_, i) => {
          const angle = (360 / layer.count) * i;
          const rad = (angle * Math.PI) / 180;
          const x = 100 + layer.r * Math.cos(rad);
          const y = 100 + layer.r * Math.sin(rad);
          return (
            <g key={`${li}-${i}`}>
              <circle cx={x} cy={y} r="8" />
              <line x1="100" y1="100" x2={100 + 90 * Math.cos(rad)} y2={100 + 90 * Math.sin(rad)} />
            </g>
          );
        })
      )}
      {Array.from({ length: petals }).map((_, i) => {
        const angle = (360 / petals) * i;
        const rad = (angle * Math.PI) / 180;
        const cx1 = 100 + 20 * Math.cos(rad + 0.3);
        const cy1 = 100 + 20 * Math.sin(rad + 0.3);
        const cx2 = 100 + 20 * Math.cos(rad - 0.3);
        const cy2 = 100 + 20 * Math.sin(rad - 0.3);
        const ex = 100 + 45 * Math.cos(rad);
        const ey = 100 + 45 * Math.sin(rad);
        return (
          <path
            key={`petal-${i}`}
            d={`M100,100 C${cx1},${cy1} ${cx1},${cy1} ${ex},${ey} C${cx2},${cy2} ${cx2},${cy2} 100,100`}
          />
        );
      })}
    </svg>
  );
}

const charVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.6, ease: "easeOut" as const },
  }),
};

function StaggeredText({ text, className }: { text: string; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          custom={i}
          variants={charVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="inline-block"
          style={char === " " ? { width: "0.3em" } : undefined}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

export default function HeroSection() {
  return (
    <section
      className="watercolor-bg"
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100dvh",
        padding: "clamp(20px, 3svh, 40px) 1.25rem max(76px, env(safe-area-inset-bottom))",
        overflow: "hidden",
      }}
    >
      <MandalaPattern />

      <div style={{ position: "relative", zIndex: 10, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", maxWidth: 600 }}>

        {/* Divine blessing heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ marginBottom: "clamp(18px, 3.2svh, 36px)" }}
        >
          <p
            style={{
              fontFamily: "var(--font-tiro), serif",
              fontSize: "clamp(1.05rem, 3.5vw, 1.35rem)",
              color: "var(--brown)",
              marginBottom: 8,
            }}
          >
            ॥ श्री परमहंस दयाल जी महाराज ॥
          </p>
          <p
            style={{
              fontFamily: "var(--font-cormorant), serif",
              fontSize: "clamp(0.72rem, 2.3vw, 0.9rem)",
              color: "var(--rose)",
              letterSpacing: 2,
            }}
          >
            With the divine grace of Shri Guru Maharaj Ji
          </p>
        </motion.div>

        {/* Bride and groom details */}
        <motion.div
          style={{
            maxWidth: 520,
            fontFamily: "var(--font-poppins), sans-serif",
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.8 }}
        >
          <h2
            style={{
              fontFamily: "var(--font-pinyon), cursive",
              fontSize: "clamp(3.1rem, 9vw, 4.8rem)",
              color: "var(--gold)",
              lineHeight: 1,
              marginBottom: 10,
            }}
          >
            Madhu
          </h2>
          <p style={{ fontSize: "clamp(0.76rem, 2.3vw, 0.88rem)", color: "var(--rose)", lineHeight: 1.7 }}>
            Grand Daughter of Smt. Sushila Devi &amp; Shri Shyamlal Nandwani
          </p>
          <p style={{ fontSize: "clamp(0.82rem, 2.5vw, 0.95rem)", color: "var(--brown)", lineHeight: 1.7, marginTop: 4 }}>
            Daughter of Mrs. Varsha &amp; Mr. Narendra Nandwani
          </p>

          <p
            style={{
              fontFamily: "var(--font-great-vibes), cursive",
              color: "var(--gold)",
              fontSize: "1.8rem",
              margin: "12px 0",
            }}
          >
            &amp;
          </p>

          <h2
            style={{
              fontFamily: "var(--font-pinyon), cursive",
              fontSize: "clamp(3.1rem, 9vw, 4.8rem)",
              color: "var(--gold)",
              lineHeight: 1,
              marginBottom: 10,
            }}
          >
            Surendra
          </h2>
          <p style={{ fontSize: "clamp(0.76rem, 2.3vw, 0.88rem)", color: "var(--rose)", lineHeight: 1.7 }}>
            Grand Son of Late Smt Janki Devi &amp; Late Shri Lalchand Hotwani
          </p>
          <p style={{ fontSize: "clamp(0.82rem, 2.5vw, 0.95rem)", color: "var(--brown)", lineHeight: 1.7, marginTop: 4 }}>
            Son of Mrs. Rekha &amp; Mr. Harish Kumar Hotwani
          </p>

          <p
            style={{
              marginTop: "clamp(16px, 2.8svh, 24px)",
              fontSize: "clamp(0.78rem, 2.4vw, 0.92rem)",
              color: "var(--brown)",
              lineHeight: 1.85,
              letterSpacing: 0.25,
            }}
          >
            Joyfully invite you to our wedding reception.<br />
            Your presence and blessings mean the world to us.
          </p>
        </motion.div>
      </div>

      {/* Bottom divider */}
      <div style={{ position: "absolute", bottom: 32, left: 0, right: 0 }}>
        <div className="section-divider" />
      </div>
    </section>
  );
}
