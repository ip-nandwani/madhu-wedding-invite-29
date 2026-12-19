"use client";

import { motion } from "framer-motion";

const MapPinMini = () => (
  <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 1C4.5 1 2.5 3 2.5 5.5C2.5 9 7 13 7 13s4.5-4 4.5-7.5C11.5 3 9.5 1 7 1z" />
    <circle cx="7" cy="5.5" r="1.5" />
  </svg>
);

const ReceptionIcon = () => (
  <svg width="36" height="36" viewBox="0 0 40 40" fill="none" stroke="#C5A55A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 7h8l-1 8c-.4 3-2 5-3 5s-2.6-2-3-5z" />
    <path d="M22 7h8l-1 8c-.4 3-2 5-3 5s-2.6-2-3-5z" />
    <path d="M14 20v8M26 20v8M9 31c3-2 7-2 10 0M21 31c3-2 7-2 10 0" />
  </svg>
);

const WeddingIcon = () => (
  <svg width="36" height="36" viewBox="0 0 40 40" fill="none" stroke="#C5A55A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M13 12v14M27 12v14M13 12h14" />
    <path d="M13 12Q20 4 27 12" />
    <circle cx="20" cy="20" r="2" fill="#C5A55A" />
  </svg>
);

type EventData = {
  time: string;
  name: string;
  description: string;
  venue: string;
  directionsUrl?: string;
  icon: React.ReactNode;
};

type DayData = {
  label: string;
  date: string;
  city?: string;
  events: EventData[];
};

const DAYS: DayData[] = [
  {
    label: "",
    date: "Tuesday, 29th December 2026",
    city: "Bhandari Farms & Resort",
    events: [
      {
        time: "2:00 PM",
        name: "Mangal Phere - Wedding Ceremony",
        description: "With sacred traditions and divine blessings, two souls unite for a lifetime of love",
        venue: "Utsav Hall, Bhandari Farms & Resort",
        directionsUrl: "https://maps.app.goo.gl/DrUDgMZxAEhxD5ZR6",
        icon: <WeddingIcon />,
      },
      {
        time: "8:30 PM onwards",
        name: "Sneh Milan - The Grand Reception",
        description: "An evening of love, laughter and togetherness, celebrating the beautiful beginning of forever",
        venue: "The Grand Onyx, Bhandari Farms & Resort",
        directionsUrl: "https://maps.app.goo.gl/DrUDgMZxAEhxD5ZR6",
        icon: <ReceptionIcon />,
      },
    ],
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
};

function EventCard({ event }: { event: EventData }) {
  return (
    <motion.div
      variants={cardVariants}
      style={{
        background: "rgba(253, 248, 244, 0.75)",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(197, 165, 90, 0.15)",
        borderRadius: 20,
        padding: "2rem 2rem 1.75rem",
        maxWidth: 440,
        width: "100%",
        margin: "0 auto",
      }}
    >
      {/* Icon + Time badge */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <span
          style={{
            display: "inline-block",
            padding: "6px 16px",
            borderRadius: 999,
            background: "rgba(197, 165, 90, 0.1)",
            border: "1px solid rgba(197, 165, 90, 0.2)",
            fontFamily: "var(--font-poppins), sans-serif",
            fontSize: "0.75rem",
            fontWeight: 500,
            letterSpacing: 1.5,
            color: "var(--gold)",
            textTransform: "uppercase",
          }}
        >
          {event.time}
        </span>
        <div style={{ opacity: 0.5 }}>{event.icon}</div>
      </div>

      {/* Event name */}
      <h4
        style={{
          fontFamily: "var(--font-cormorant), serif",
          fontSize: "1.6rem",
          fontWeight: 600,
          color: "var(--brown)",
          marginBottom: 10,
          lineHeight: 1.2,
        }}
      >
        {event.name}
      </h4>

      {/* Poetic description */}
      <p
        style={{
          fontFamily: "var(--font-great-vibes), cursive",
          fontSize: "1.15rem",
          color: "var(--rose)",
          lineHeight: 1.5,
          marginBottom: 16,
        }}
      >
        {event.description}
      </p>

      {/* Venue */}
      <div style={{
        display: "flex",
        alignItems: "flex-start",
        gap: 6,
        fontFamily: "var(--font-poppins), sans-serif",
        fontSize: "0.8rem",
        color: "rgba(60, 47, 47, 0.6)",
        lineHeight: 1.5,
      }}>
        <span style={{ color: "var(--gold)", marginTop: 2, flexShrink: 0 }}>
          <MapPinMini />
        </span>
        <span>{event.venue}</span>
      </div>

      {event.directionsUrl && (
        <div style={{ marginTop: 12 }}>
          <motion.a
            href={event.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              padding: "5px 14px",
              borderRadius: 999,
              border: "1px solid rgba(197, 165, 90, 0.35)",
              background: "rgba(197, 165, 90, 0.06)",
              color: "var(--rose)",
              textDecoration: "none",
              fontFamily: "var(--font-poppins), sans-serif",
              fontSize: "0.7rem",
              fontWeight: 500,
              letterSpacing: 1.4,
              textTransform: "uppercase",
              transition: "background 0.2s ease, border-color 0.2s ease",
            }}
          >
            <span>Get Directions</span>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </motion.a>
        </div>
      )}
    </motion.div>
  );
}

function DayHeader({ day }: { day: DayData }) {
  return (
    <motion.div
      variants={cardVariants}
      style={{ textAlign: "center", marginBottom: 28 }}
    >
      <span
        style={{
          fontFamily: "var(--font-great-vibes), cursive",
          fontSize: "1.4rem",
          color: "var(--gold)",
          display: "block",
          marginBottom: 6,
        }}
      >
        {day.label}
      </span>
      <h3
        style={{
          fontFamily: "var(--font-lora), serif",
          fontSize: "clamp(1.5rem, 4vw, 2rem)",
          fontWeight: 600,
          color: "var(--brown)",
          marginBottom: 12,
          lineHeight: 1.3,
        }}
      >
        {day.date}
      </h3>
      {day.city && (
        <span
          style={{
            display: "inline-block",
            padding: "6px 20px",
            borderRadius: 999,
            background: "rgba(197, 165, 90, 0.08)",
            border: "1px solid rgba(197, 165, 90, 0.2)",
            fontFamily: "var(--font-poppins), sans-serif",
            fontSize: "0.7rem",
            fontWeight: 500,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: "var(--gold)",
          }}
        >
          {day.city}
        </span>
      )}
    </motion.div>
  );
}

export default function EventsTimeline() {
  return (
    <section
      style={{
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "clamp(48px, 8svh, 80px) 1.5rem max(84px, env(safe-area-inset-bottom))",
        overflow: "hidden",
      }}
    >
      {/* Section heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        style={{ textAlign: "center", marginBottom: 40 }}
      >
        <h2
          className="gold-gradient"
          style={{
            fontFamily: "var(--font-cormorant), serif",
            fontSize: "clamp(2.2rem, 5vw, 3.2rem)",
            fontWeight: 700,
            marginBottom: 16,
          }}
        >
          The Celebration
        </h2>
        <div className="section-divider" />
      </motion.div>

      {/* Days */}
      <div style={{ maxWidth: 520, width: "100%", margin: "0 auto" }}>
        {DAYS.map((day, dayIndex) => (
          <motion.div
            key={dayIndex}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            style={{
              marginBottom: dayIndex < DAYS.length - 1 ? 72 : 0,
            }}
          >
            <DayHeader day={day} />

            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              {day.events.map((event, eventIndex) => (
                <EventCard key={eventIndex} event={event} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
