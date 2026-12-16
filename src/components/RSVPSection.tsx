"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EVENTS = [
  "Haldi Ceremony",
  "Satsang",
  "Ring Ceremony / Party",
  "Wedding Ceremony",
  "Reception",
] as const;

const DIET_OPTIONS = ["Veg", "Jain", "No Preference"] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" as const },
  }),
};

interface FloatingInputProps {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  index: number;
}

function FloatingInput({
  label,
  type = "text",
  value,
  onChange,
  required,
  index,
}: FloatingInputProps) {
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;

  return (
    <motion.div
      custom={index}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      style={{ position: "relative", marginBottom: "1.75rem" }}
    >
      <label
        style={{
          position: "absolute",
          left: 0,
          top: active ? -8 : 12,
          fontSize: active ? "0.7rem" : "0.875rem",
          color: active ? "var(--gold)" : "rgba(250, 243, 235, 0.5)",
          fontFamily: "var(--font-poppins), sans-serif",
          transition: "all 0.25s ease",
          pointerEvents: "none",
          letterSpacing: active ? 1 : 0,
        }}
      >
        {label}
        {required && " *"}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        required={required}
        style={{
          width: "100%",
          padding: "0.75rem 0",
          background: "transparent",
          border: "none",
          borderBottom: `1px solid ${focused ? "var(--gold)" : "rgba(197, 165, 90, 0.3)"}`,
          color: "var(--cream)",
          fontFamily: "var(--font-poppins), sans-serif",
          fontSize: "0.9rem",
          outline: "none",
          transition: "border-color 0.3s ease",
        }}
      />
    </motion.div>
  );
}

function ConfettiOverlay() {
  const petals = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 2,
    duration: 2 + Math.random() * 2,
    size: 4 + Math.random() * 6,
    color:
      ["var(--gold)", "var(--blush)", "var(--rose)", "var(--lavender)"][
        i % 4
      ],
  }));

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
        zIndex: 10,
      }}
    >
      {petals.map((p) => (
        <span
          key={p.id}
          style={{
            position: "absolute",
            left: p.left,
            top: -10,
            width: p.size,
            height: p.size * 1.3,
            borderRadius: "50% 50% 50% 0",
            background: p.color,
            opacity: 0,
            animation: `confettiFall ${p.duration}s ease-out ${p.delay}s forwards`,
          }}
        />
      ))}
    </div>
  );
}

export default function RSVPSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState(1);
  const [events, setEvents] = useState<Set<string>>(new Set());
  const [diet, setDiet] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function toggleEvent(ev: string) {
    setEvents((prev) => {
      const next = new Set(prev);
      if (next.has(ev)) next.delete(ev);
      else next.add(ev);
      return next;
    });
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      style={{
        background: "var(--charcoal)",
        padding: "6rem 1.5rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
        className="gold-gradient"
        style={{
          fontFamily: "var(--font-cormorant), serif",
          fontSize: "clamp(2.2rem, 5vw, 3.2rem)",
          fontWeight: 700,
          letterSpacing: 1,
          textAlign: "center",
          marginBottom: "0.75rem",
        }}
      >
        Will You Join Us?
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        style={{
          fontFamily: "var(--font-tiro), serif",
          fontSize: "1.1rem",
          color: "var(--cream)",
          textAlign: "center",
          marginBottom: "0.75rem",
          opacity: 0.8,
        }}
      >
        आपकी उपस्थिति हमारे लिए अनमोल है
      </motion.p>

      <div className="section-divider" style={{ marginBottom: "3rem" }} />

      <div style={{ width: "100%", maxWidth: 560, position: "relative" }}>
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              onSubmit={handleSubmit}
            >
              <FloatingInput
                label="Full Name"
                value={name}
                onChange={setName}
                required
                index={0}
              />
              <FloatingInput
                label="Phone / WhatsApp"
                type="tel"
                value={phone}
                onChange={setPhone}
                required
                index={1}
              />

              {/* Guest stepper */}
              <motion.div
                custom={2}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                style={{ marginBottom: "1.75rem" }}
              >
                <label
                  style={{
                    display: "block",
                    fontSize: "0.7rem",
                    color: "var(--gold)",
                    fontFamily: "var(--font-poppins), sans-serif",
                    letterSpacing: 1,
                    marginBottom: 8,
                  }}
                >
                  Number of Guests *
                </label>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      border: "1px solid rgba(197, 165, 90, 0.4)",
                      background: "transparent",
                      color: "var(--gold)",
                      fontSize: "1.1rem",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "all 0.2s",
                    }}
                  >
                    −
                  </button>
                  <span
                    style={{
                      fontFamily: "var(--font-cormorant), serif",
                      fontSize: "1.5rem",
                      color: "var(--cream)",
                      minWidth: 32,
                      textAlign: "center",
                    }}
                  >
                    {guests}
                  </span>
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.min(10, g + 1))}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      border: "1px solid rgba(197, 165, 90, 0.4)",
                      background: "transparent",
                      color: "var(--gold)",
                      fontSize: "1.1rem",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "all 0.2s",
                    }}
                  >
                    +
                  </button>
                </div>
              </motion.div>

              {/* Event checkboxes */}
              <motion.div
                custom={3}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                style={{ marginBottom: "1.75rem" }}
              >
                <label
                  style={{
                    display: "block",
                    fontSize: "0.7rem",
                    color: "var(--gold)",
                    fontFamily: "var(--font-poppins), sans-serif",
                    letterSpacing: 1,
                    marginBottom: 10,
                  }}
                >
                  Attending Events
                </label>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.5rem",
                  }}
                >
                  {EVENTS.map((ev) => {
                    const selected = events.has(ev);
                    return (
                      <button
                        key={ev}
                        type="button"
                        onClick={() => toggleEvent(ev)}
                        style={{
                          padding: "0.45rem 1rem",
                          borderRadius: 999,
                          border: `1px solid ${selected ? "var(--gold)" : "rgba(197, 165, 90, 0.25)"}`,
                          background: selected
                            ? "rgba(197, 165, 90, 0.15)"
                            : "transparent",
                          color: selected
                            ? "var(--gold)"
                            : "rgba(250, 243, 235, 0.55)",
                          fontFamily: "var(--font-poppins), sans-serif",
                          fontSize: "0.78rem",
                          cursor: "pointer",
                          transition: "all 0.25s ease",
                        }}
                      >
                        {selected && "✓ "}
                        {ev}
                      </button>
                    );
                  })}
                </div>
              </motion.div>

              {/* Dietary preference */}
              <motion.div
                custom={4}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                style={{ marginBottom: "1.75rem" }}
              >
                <label
                  style={{
                    display: "block",
                    fontSize: "0.7rem",
                    color: "var(--gold)",
                    fontFamily: "var(--font-poppins), sans-serif",
                    letterSpacing: 1,
                    marginBottom: 8,
                  }}
                >
                  Dietary Preferences
                </label>
                <select
                  value={diet}
                  onChange={(e) => setDiet(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "0.75rem 0",
                    background: "transparent",
                    border: "none",
                    borderBottom: "1px solid rgba(197, 165, 90, 0.3)",
                    color: diet ? "var(--cream)" : "rgba(250, 243, 235, 0.4)",
                    fontFamily: "var(--font-poppins), sans-serif",
                    fontSize: "0.9rem",
                    outline: "none",
                    cursor: "pointer",
                    appearance: "none",
                    WebkitAppearance: "none",
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23C5A55A' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 4px center",
                  }}
                >
                  <option value="" style={{ background: "var(--charcoal)" }}>
                    Select preference
                  </option>
                  {DIET_OPTIONS.map((opt) => (
                    <option
                      key={opt}
                      value={opt}
                      style={{ background: "var(--charcoal)", color: "var(--cream)" }}
                    >
                      {opt}
                    </option>
                  ))}
                </select>
              </motion.div>

              {/* Message */}
              <motion.div
                custom={5}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                style={{ position: "relative", marginBottom: "2rem" }}
              >
                <label
                  style={{
                    display: "block",
                    fontSize: "0.7rem",
                    color: "var(--gold)",
                    fontFamily: "var(--font-poppins), sans-serif",
                    letterSpacing: 1,
                    marginBottom: 8,
                  }}
                >
                  Message for the Couple
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  style={{
                    width: "100%",
                    padding: "0.75rem 0",
                    background: "transparent",
                    border: "none",
                    borderBottom: "1px solid rgba(197, 165, 90, 0.3)",
                    color: "var(--cream)",
                    fontFamily: "var(--font-poppins), sans-serif",
                    fontSize: "0.9rem",
                    outline: "none",
                    resize: "vertical",
                    minHeight: 60,
                  }}
                  placeholder="Your wishes & blessings..."
                />
              </motion.div>

              {/* Submit */}
              <motion.div
                custom={6}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                style={{ textAlign: "center" }}
              >
                <button
                  type="submit"
                  style={{
                    padding: "0.85rem 3rem",
                    borderRadius: 999,
                    border: "none",
                    background:
                      "linear-gradient(135deg, #C5A55A 0%, #E8D5A3 50%, #C5A55A 100%)",
                    color: "var(--charcoal)",
                    fontFamily: "var(--font-cormorant), serif",
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    letterSpacing: 1.5,
                    cursor: "pointer",
                    transition: "transform 0.2s, box-shadow 0.2s",
                    boxShadow: "0 4px 20px rgba(197, 165, 90, 0.3)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.03)";
                    e.currentTarget.style.boxShadow =
                      "0 6px 28px rgba(197, 165, 90, 0.45)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.boxShadow =
                      "0 4px 20px rgba(197, 165, 90, 0.3)";
                  }}
                >
                  Send RSVP
                </button>
              </motion.div>
            </motion.form>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              style={{
                textAlign: "center",
                padding: "3rem 1rem",
                position: "relative",
              }}
            >
              <ConfettiOverlay />
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  border: "2px solid var(--gold)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 1.5rem",
                }}
              >
                <motion.svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--gold)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  <motion.path
                    d="M20 6L9 17l-5-5"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                  />
                </motion.svg>
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: "1.75rem",
                  fontWeight: 600,
                  color: "var(--cream)",
                  marginBottom: "0.75rem",
                }}
              >
                Thank you!
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-poppins), sans-serif",
                  fontSize: "0.9rem",
                  color: "var(--cream)",
                  opacity: 0.7,
                  lineHeight: 1.7,
                }}
              >
                We can&apos;t wait to celebrate with you
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style jsx>{`
        @keyframes confettiFall {
          0% {
            opacity: 1;
            transform: translateY(0) rotate(0deg);
          }
          100% {
            opacity: 0;
            transform: translateY(500px) rotate(720deg);
          }
        }
        ::placeholder {
          color: rgba(250, 243, 235, 0.3);
          font-style: italic;
        }
        select option {
          background: var(--charcoal);
        }
      `}</style>
    </section>
  );
}
