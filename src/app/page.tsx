"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const EnvelopePreloader = dynamic(() => import("@/components/EnvelopePreloader"), { ssr: false });
const HeroSection = dynamic(() => import("@/components/HeroSection"), { ssr: false });
const EventsTimeline = dynamic(() => import("@/components/EventsTimeline"), { ssr: false });
const RSVPSection = dynamic(() => import("@/components/RSVPSectionSimple"), { ssr: false });
const Footer = dynamic(() => import("@/components/Footer"), { ssr: false });
const FloatingPetals = dynamic(() => import("@/components/FloatingPetals"), { ssr: false });
const AudioToggle = dynamic(() => import("@/components/AudioToggle"), { ssr: false });

function DepthSection({
  children,
  index,
  nextHref,
  showScrollCue = true,
  onNavigate,
}: {
  children: React.ReactNode;
  index: number;
  nextHref?: string;
  showScrollCue?: boolean;
  onNavigate?: (href: string) => void;
}) {
  void index;
  return (
    <div className="screen-section depth-section">
      {children}
      {showScrollCue && index < 3 && nextHref && <ScrollCue href={nextHref} onNavigate={onNavigate} />}
    </div>
  );
}

function ScrollCue({ href = "#events", onNavigate }: { href?: string; onNavigate?: (href: string) => void }) {
  const handleClick = () => {
    if (onNavigate) {
      onNavigate(href);
      return;
    }
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: "max(20px, env(safe-area-inset-bottom))",
        zIndex: 30,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <motion.button
        type="button"
        onClick={handleClick}
        aria-label="Scroll to the next section"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        style={{
          pointerEvents: "auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          border: "none",
          background: "transparent",
          color: "#7A1F2B",
          cursor: "pointer",
          fontFamily: "var(--font-cinzel), serif",
          fontSize: 10,
          letterSpacing: 4,
          textTransform: "uppercase",
        }}
      >
        <span style={{ paddingLeft: 4 }}>Scroll</span>
        <motion.span
          aria-hidden="true"
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.35, repeat: Infinity, ease: "easeInOut" }}
          style={{ fontSize: 20, lineHeight: 0.8, color: "var(--gold)" }}
        >
          ↓
        </motion.span>
      </motion.button>
    </div>
  );
}

export default function Home() {
  const [showContent, setShowContent] = useState(false);
  const [canScrollMore, setCanScrollMore] = useState(true);
  const scrollContainerRef = useRef<HTMLElement | null>(null);
  const touchClampActiveRef = useRef(false);

  const handleNavigate = useCallback((href: string) => {
    const el = scrollContainerRef.current;
    const target = document.querySelector<HTMLElement>(href);
    if (!el || !target) return;
    touchClampActiveRef.current = false;
    const wrapper = target.closest<HTMLElement>(".screen-section") ?? target;
    el.scrollTo({ top: wrapper.offsetTop, behavior: "smooth" });
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (!showContent) return;
    const el = scrollContainerRef.current;
    if (!el) return;

    let touchAnchorIndex = 0;
    let wheelAcc = 0;
    let lastWheelAt = 0;
    let lastStepAt = 0;
    let prevAbsDelta = 0;

    const getSections = () =>
      Array.from(el.querySelectorAll<HTMLElement>(":scope > .screen-section"));

    const getCurrentIndex = () => {
      const viewHeight = el.clientHeight || 1;
      return Math.round(el.scrollTop / viewHeight);
    };

    const updateScrollCue = () => {
      const remaining = el.scrollHeight - el.scrollTop - el.clientHeight;
      setCanScrollMore(remaining > 4);
    };

    const handleScroll = () => {
      if (touchClampActiveRef.current) {
        const viewHeight = el.clientHeight || 1;
        const maxIndex = Math.max(0, getSections().length - 1);
        const minTop = Math.max(0, touchAnchorIndex - 1) * viewHeight;
        const maxTop = Math.min(maxIndex, touchAnchorIndex + 1) * viewHeight;

        if (el.scrollTop > maxTop + 1) {
          el.scrollTop = maxTop;
        } else if (el.scrollTop < minTop - 1) {
          el.scrollTop = minTop;
        }
      }

      updateScrollCue();
    };

    const handleTouchStart = (event: TouchEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest('[data-rsvp-modal="true"]')) {
        touchClampActiveRef.current = false;
        return;
      }
      touchAnchorIndex = getCurrentIndex();
      touchClampActiveRef.current = true;
    };

    const handleWheel = (event: WheelEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest('[data-rsvp-modal="true"]')) return;
      if (Math.abs(event.deltaY) < 1) return;

      event.preventDefault();
      touchClampActiveRef.current = false;

      const now = performance.now();
      const absDelta = Math.abs(event.deltaY);
      const sinceLastWheel = now - lastWheelAt;
      const sinceLastStep = now - lastStepAt;
      lastWheelAt = now;

      if (sinceLastWheel > 120) {
        wheelAcc = 0;
      }

      if (sinceLastStep < 480) {
        prevAbsDelta = absDelta;
        return;
      }

      // Ignore decaying trackpad inertia tail from the previous flick
      if (sinceLastWheel < 90 && absDelta <= 18 && absDelta <= prevAbsDelta + 2) {
        prevAbsDelta = absDelta;
        return;
      }

      prevAbsDelta = absDelta;
      wheelAcc += event.deltaY;

      if (Math.abs(wheelAcc) >= 24) {
        const dir = wheelAcc > 0 ? 1 : -1;
        wheelAcc = 0;
        const sections = getSections();
        const currentIndex = getCurrentIndex();
        const nextIndex = Math.max(0, Math.min(sections.length - 1, currentIndex + dir));
        if (nextIndex !== currentIndex) {
          lastStepAt = now;
          el.scrollTo({ top: sections[nextIndex].offsetTop, behavior: "smooth" });
        }
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      const activeTag = document.activeElement?.tagName;
      if (activeTag === "INPUT" || activeTag === "TEXTAREA" || activeTag === "SELECT") return;

      let dir = 0;
      if (event.key === "ArrowDown" || event.key === "PageDown" || (event.key === " " && !event.shiftKey)) {
        dir = 1;
      } else if (event.key === "ArrowUp" || event.key === "PageUp") {
        dir = -1;
      }
      if (dir === 0) return;

      event.preventDefault();
      touchClampActiveRef.current = false;
      const sections = getSections();
      const currentIndex = getCurrentIndex();
      const nextIndex = Math.max(0, Math.min(sections.length - 1, currentIndex + dir));
      if (nextIndex !== currentIndex) {
        el.scrollTo({ top: sections[nextIndex].offsetTop, behavior: "smooth" });
      }
    };

    updateScrollCue();
    el.addEventListener("scroll", handleScroll, { passive: true });
    el.addEventListener("touchstart", handleTouchStart, { passive: true });
    el.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", updateScrollCue);

    return () => {
      el.removeEventListener("scroll", handleScroll);
      el.removeEventListener("touchstart", handleTouchStart);
      el.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", updateScrollCue);
    };
  }, [showContent]);

  return (
    <>
      {!showContent && (
        <EnvelopePreloader onComplete={() => setShowContent(true)} />
      )}

      {showContent && (
        <>
          <FloatingPetals />
          <AudioToggle />

          <main ref={scrollContainerRef} className="relative z-10 scroll-perspective invitation-scroll-snap">
            <DepthSection index={0} nextHref="#events" showScrollCue={canScrollMore} onNavigate={handleNavigate}>
              <section id="hero">
                <HeroSection />
              </section>
            </DepthSection>

            <DepthSection index={1} nextHref="#rsvp" showScrollCue={canScrollMore} onNavigate={handleNavigate}>
              <section id="events">
                <EventsTimeline />
              </section>
            </DepthSection>

            <DepthSection index={2} nextHref="#footer" showScrollCue={canScrollMore} onNavigate={handleNavigate}>
              <section id="rsvp">
                <RSVPSection />
              </section>
            </DepthSection>

            <DepthSection index={3} showScrollCue={false}>
              <section id="footer">
                <Footer />
              </section>
            </DepthSection>
          </main>
        </>
      )}
    </>
  );
}
