"use client";

import { motion } from "framer-motion";

const DiyaIcon = () => (
  <svg width="36" height="36" viewBox="0 0 40 40" fill="none" stroke="#C5A55A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="20" cy="28" rx="10" ry="5" />
    <path d="M14 28c0-6 3-10 6-10s6 4 6 10" />
    <path d="M20 18v-4" />
    <path d="M18 10c1-3 3-3 4 0" />
    <path d="M17 8c1.5-4 4.5-4 6 0" />
  </svg>
);

const HennaIcon = () => (
  <svg width="36" height="36" viewBox="0 0 40 40" fill="none" stroke="#C5A55A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 36v-14" />
    <path d="M20 22c-3-2-7-1-8 3" />
    <path d="M20 22c3-2 7-1 8 3" />
    <path d="M20 28c-2-1.5-5-1-6 2" />
    <path d="M20 28c2-1.5 5-1 6 2" />
    <path d="M16 8a4 4 0 0 1 8 0" />
    <path d="M16 8v5c0 2 1.5 4 4 4s4-2 4-4V8" />
    <circle cx="20" cy="10" r="1" fill="#C5A55A" />
    <path d="M18 14h4" />
  </svg>
);

const FlameIcon = () => (
  <svg width="36" height="36" viewBox="0 0 40 40" fill="none" stroke="#C5A55A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6c-2 6-8 10-8 18a8 8 0 0 0 16 0c0-8-6-12-8-18z" />
    <path d="M20 14c-1 3-4 5-4 10a4 4 0 0 0 8 0c0-5-3-7-4-10z" />
    <line x1="20" y1="34" x2="20" y2="38" />
    <ellipse cx="20" cy="38" rx="6" ry="1.5" />
  </svg>
);

const MandapIcon = () => (
  <svg width="36" height="36" viewBox="0 0 40 40" fill="none" stroke="#C5A55A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 34V16" />
    <path d="M32 34V16" />
    <path d="M8 16c4-6 8-8 12-8s8 2 12 8" />
    <path d="M12 16v18" />
    <path d="M28 16v18" />
    <line x1="8" y1="34" x2="32" y2="34" />
    <ellipse cx="20" cy="10" rx="3" ry="2" />
    <path d="M20 8V5" />
    <path d="M18 5h4" />
    <path d="M16 22c0 0 2 4 4 4s4-4 4-4" />
  </svg>
);

const SparkleIcon = () => (
  <svg width="36" height="36" viewBox="0 0 40 40" fill="none" stroke="#C5A55A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 4v6" />
    <path d="M20 30v6" />
    <path d="M4 20h6" />
    <path d="M30 20h6" />
    <path d="M9 9l4 4" />
    <path d="M27 27l4 4" />
    <path d="M9 31l4-4" />
    <path d="M27 9l4 4" />
    <circle cx="20" cy="20" r="6" />
    <circle cx="20" cy="20" r="2" fill="#C5A55A" />
  </svg>
);

const JourneyIcon = () => (
  <svg width="36" height="36" viewBox="0 0 40 40" fill="none" stroke="#C5A55A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 34c4-4 8-14 14-14s10 10 14 14" strokeDasharray="4 3" />
    <circle cx="8" cy="32" r="2" />
    <circle cx="32" cy="32" r="2" />
    <path d="M18 16l2-4 2 4" />
    <path d="M20 12V8" />
  </svg>
);

const MapPinMini = () => (
  <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 1C4.5 1 2.5 3 2.5 5.5C2.5 9 7 13 7 13s4.5-4 4.5-7.5C11.5 3 9.5 1 7 1z" />
    <circle cx="7" cy="5.5" r="1.5" />
  </svg>
);

const HaldiIcon = () => (
  <svg width="36" height="36" viewBox="0 0 40 40" fill="none" stroke="#C5A55A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="20" cy="28" rx="12" ry="5" />
    <path d="M8 28c2 7 22 7 24 0" />
    <ellipse cx="20" cy="27" rx="9" ry="3" fill="#E8D5A3" fillOpacity="0.35" />
    <circle cx="17" cy="25" r="1" fill="#C5A55A" />
    <circle cx="21" cy="24" r="1" fill="#C5A55A" />
    <circle cx="24" cy="26" r="1" fill="#C5A55A" />
  </svg>
);

const RingIcon = () => (
  <svg width="36" height="36" viewBox="0 0 40 40" fill="none" stroke="#C5A55A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="20" cy="23" r="9" />
    <path d="M15 14l5-8 5 8-5 4z" fill="#E8D5A3" fillOpacity="0.28" />
    <path d="M15 14h10M20 6v8" />
  </svg>
);

const ReceptionIcon = () => (
  <svg width="36" height="36" viewBox="0 0 40 40" fill="none" stroke="#C5A55A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 7h8l-1 8c-.4 3-2 5-3 5s-2.6-2-3-5z" />
    <path d="M22 7h8l-1 8c-.4 3-2 5-3 5s-2.6-2-3-5z" />
    <path d="M14 20v8M26 20v8M9 31c3-2 7-2 10 0M21 31c3-2 7-2 10 0" />
  </svg>
);

type EventData = {
  time: string;
  name: string;
  description: string;
  venue: string;
  icon: React.ReactNode;
};

type DayData = {
  label: string;
  date: string;
  city?: string;
  events: EventData[];
  isRestDay?: boolean;
  restMessage?: string;
};

const DAYS: DayData[] = [
  {
    label: "",
    date: "Monday, 28th December 2026",
    city: "Bhandari Farms & Resort",
    events: [
      {
        time: "12:00 PM onwards",
        name: "Blossoms Before Forever - Haldi",
        description: "A splash of yellow, a shower of flowers and a beautiful beginning filled with love and laughter",
        venue: "Utsav Hall, Bhandari Farms & Resort",
        icon: <DiyaIcon />,
      },
      {
        time: "4:00 PM onwards",
        name: "Shubh Satsang",
        description: "An afternoon of devotion, divine blessings and prayers for a beautiful journey ahead",
        venue: "Utsav Hall, Bhandari Farms & Resort",
        icon: <FlameIcon />,
      },
      {
        time: "8:30 PM onwards",
        name: "Geet & Groove - Ring Ceremony",
        description: "An evening filled with music, dance, laughter and unforgettable memories",
        venue: "Amrit Bindu Lawn, Bhandari Farms & Resort",
        icon: <RingIcon />,
      },
    ],
  },
  {
    label: "",
    date: "Tuesday, 29th December 2026",
    city: "Bhandari Farms & Resort",
    events: [
      {
        time: "2:00 PM",
        name: "Mangal Phere - Wedding Ceremony",
        description: "With sacred traditions and divine blessings, two souls unite for a lifetime of love",
        venue: "Bhandari Farms & Resort",
        icon: <MandapIcon />,
      },
      {
        time: "8:30 PM onwards",
        name: "Sneh Milan - The Grand Reception",
        description: "An evening of love, laughter and togetherness, celebrating the beautiful beginning of forever",
        venue: "The Grand Onex, Bhandari Farms & Resort",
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
    </motion.div>
  );
}

function DayHeader({ day }: { day: DayData }) {
  return (
    <motion.div
      variants={cardVariants}
      style={{ textAlign: "center", marginBottom: 40 }}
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

function RestDayCard({ message }: { message: string }) {
  return (
    <motion.div
      variants={cardVariants}
      style={{
        background: "rgba(253, 248, 244, 0.5)",
        backdropFilter: "blur(8px)",
        border: "1px solid rgba(197, 165, 90, 0.1)",
        borderRadius: 20,
        padding: "2.5rem 2rem",
        maxWidth: 440,
        width: "100%",
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <div style={{ opacity: 0.35, display: "flex", justifyContent: "center", marginBottom: 16 }}>
        <JourneyIcon />
      </div>
      <p
        style={{
          fontFamily: "var(--font-great-vibes), cursive",
          fontSize: "1.25rem",
          color: "rgba(60, 47, 47, 0.5)",
          lineHeight: 1.6,
        }}
      >
        {message}
      </p>
    </motion.div>
  );
}

export default function EventsTimeline() {
  return (
    <section style={{ padding: "6rem 1.5rem 5rem", overflow: "hidden" }}>
      {/* Section heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        style={{ textAlign: "center", marginBottom: 60 }}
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
          The Celebrations
        </h2>
        <div className="section-divider" />
      </motion.div>

      {/* Days */}
      <div style={{ maxWidth: 520, margin: "0 auto" }}>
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

            {day.isRestDay && day.restMessage ? (
              <RestDayCard message={day.restMessage} />
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                {day.events.map((event, eventIndex) => (
                  <EventCard key={eventIndex} event={event} />
                ))}
              </div>
            )}

            {/* Decorative connector between days */}
            {dayIndex < DAYS.length - 1 && (
              <div style={{
                display: "flex",
                justifyContent: "center",
                marginTop: 48,
              }}>
                <div style={{
                  width: 1,
                  height: 40,
                  background: "linear-gradient(180deg, rgba(197, 165, 90, 0.3), transparent)",
                }} />
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
