"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const EnvelopePreloader = dynamic(() => import("@/components/EnvelopePreloader"), { ssr: false });
const HeroSection = dynamic(() => import("@/components/HeroSection"), { ssr: false });
const EventsTimeline = dynamic(() => import("@/components/EventsTimeline"), { ssr: false });
const VenueSection = dynamic(() => import("@/components/VenueSectionSimple"), { ssr: false });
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
      {showScrollCue && index < 4 && nextHref && <ScrollCue href={nextHref} onNavigate={onNavigate} />}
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
  const programmaticTargetRef = useRef<number | null>(null);
  const programmaticTimeoutRef = useRef<number | null>(null);

  const scrollToOffset = useCallback((targetTop: number) => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const clampedTop = Math.max(0, Math.min(targetTop, el.scrollHeight - el.clientHeight));
    if (Math.abs(el.scrollTop - clampedTop) <= 2) return;

    programmaticTargetRef.current = clampedTop;
    if (programmaticTimeoutRef.current !== null) {
      window.clearTimeout(programmaticTimeoutRef.current);
    }
    programmaticTimeoutRef.current = window.setTimeout(() => {
      programmaticTargetRef.current = null;
      programmaticTimeoutRef.current = null;
    }, 800);

    el.scrollTo({ top: clampedTop, behavior: "smooth" });
  }, []);

  const handleNavigate = useCallback(
    (href: string) => {
      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;
      const wrapper = target.closest<HTMLElement>(".screen-section") ?? target;
      scrollToOffset(wrapper.offsetTop);
    },
    [scrollToOffset]
  );

  useEffect(() => {
    document.documentElement.style.overflowY = showContent ? "auto" : "hidden";
    document.body.style.overflowY = showContent ? "visible" : "hidden";

    return () => {
      document.documentElement.style.overflowY = "";
      document.body.style.overflowY = "";
    };
  }, [showContent]);

  useEffect(() => {
    if (!showContent) return;
    const el = scrollContainerRef.current;
    if (!el) return;

    let lastScrollTop = el.scrollTop;
    let gestureStartTop = el.scrollTop;
    let direction: "down" | "up" = "down";
    let isTouching = false;
    let wheelActive = false;
    let wheelTimer: number | null = null;
    let snapTimer: number | null = null;

    const updateScrollCue = () => {
      const remaining = el.scrollHeight - el.scrollTop - el.clientHeight;
      setCanScrollMore(remaining > 4);
    };

    const snapIfCrossingBoundary = () => {
      if (isTouching || programmaticTargetRef.current !== null) return;

      const top = el.scrollTop;
      const viewHeight = el.clientHeight;
      const bottom = top + viewHeight;

      if (top <= 2 || el.scrollHeight - bottom <= 2) return;

      const sections = Array.from(el.querySelectorAll<HTMLElement>(":scope > .screen-section"));
      const currentIndex = sections.findIndex(
        (section) => top >= section.offsetTop && top < section.offsetTop + section.offsetHeight
      );
      if (currentIndex === -1 || currentIndex >= sections.length - 1) return;

      const currentSection = sections[currentIndex];
      const nextSection = sections[currentIndex + 1];
      const boundary = currentSection.offsetTop + currentSection.offsetHeight;

      // Completely inside currentSection -> do not snap while scrolling through a multi-screen section
      if (bottom <= boundary + 2) return;

      const aRestTop = Math.max(currentSection.offsetTop, boundary - viewHeight);
      const visibleNext = bottom - boundary;
      const visibleCurrent = boundary - top;
      const threshold = 24;

      if (direction === "down") {
        const hadCompletedCurrent = gestureStartTop >= aRestTop - 8;
        if (hadCompletedCurrent && visibleNext >= threshold) {
          scrollToOffset(nextSection.offsetTop);
        } else {
          scrollToOffset(aRestTop);
        }
      } else {
        const wasAtTopOfNext = gestureStartTop <= nextSection.offsetTop + 8;
        if (wasAtTopOfNext && visibleCurrent >= threshold) {
          scrollToOffset(aRestTop);
        } else {
          scrollToOffset(nextSection.offsetTop);
        }
      }
    };

    const scheduleSnap = () => {
      if (snapTimer !== null) {
        window.clearTimeout(snapTimer);
      }
      snapTimer = window.setTimeout(() => {
        snapTimer = null;
        snapIfCrossingBoundary();
      }, 140);
    };

    const handleScroll = () => {
      const currentTop = el.scrollTop;
      if (Math.abs(currentTop - lastScrollTop) > 0.5) {
        direction = currentTop >= lastScrollTop ? "down" : "up";
        if (!isTouching && !wheelActive && snapTimer === null && programmaticTargetRef.current === null) {
          gestureStartTop = lastScrollTop;
        }
        lastScrollTop = currentTop;
      }

      updateScrollCue();

      if (programmaticTargetRef.current !== null) {
        if (Math.abs(currentTop - programmaticTargetRef.current) <= 2) {
          programmaticTargetRef.current = null;
          gestureStartTop = currentTop;
          if (programmaticTimeoutRef.current !== null) {
            window.clearTimeout(programmaticTimeoutRef.current);
            programmaticTimeoutRef.current = null;
          }
        }
        return;
      }

      scheduleSnap();
    };

    const cancelProgrammaticOnUserInput = () => {
      programmaticTargetRef.current = null;
      if (programmaticTimeoutRef.current !== null) {
        window.clearTimeout(programmaticTimeoutRef.current);
        programmaticTimeoutRef.current = null;
      }
    };

    const handleWheel = () => {
      cancelProgrammaticOnUserInput();
      if (!wheelActive) {
        gestureStartTop = el.scrollTop;
        wheelActive = true;
      }
      if (wheelTimer !== null) {
        window.clearTimeout(wheelTimer);
      }
      wheelTimer = window.setTimeout(() => {
        wheelActive = false;
        wheelTimer = null;
      }, 250);
    };

    const handleTouchStart = () => {
      isTouching = true;
      gestureStartTop = el.scrollTop;
      cancelProgrammaticOnUserInput();
      if (snapTimer !== null) {
        window.clearTimeout(snapTimer);
        snapTimer = null;
      }
    };

    const handleTouchEnd = () => {
      isTouching = false;
      scheduleSnap();
    };

    updateScrollCue();
    el.addEventListener("scroll", handleScroll, { passive: true });
    el.addEventListener("wheel", handleWheel, { passive: true });
    el.addEventListener("touchstart", handleTouchStart, { passive: true });
    el.addEventListener("touchend", handleTouchEnd, { passive: true });
    el.addEventListener("touchcancel", handleTouchEnd, { passive: true });
    window.addEventListener("resize", updateScrollCue);

    return () => {
      if (snapTimer !== null) window.clearTimeout(snapTimer);
      if (wheelTimer !== null) window.clearTimeout(wheelTimer);
      if (programmaticTimeoutRef.current !== null) window.clearTimeout(programmaticTimeoutRef.current);
      el.removeEventListener("scroll", handleScroll);
      el.removeEventListener("wheel", handleWheel);
      el.removeEventListener("touchstart", handleTouchStart);
      el.removeEventListener("touchend", handleTouchEnd);
      el.removeEventListener("touchcancel", handleTouchEnd);
      window.removeEventListener("resize", updateScrollCue);
    };
  }, [showContent, scrollToOffset]);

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

            <DepthSection index={1} nextHref="#venues" showScrollCue={canScrollMore} onNavigate={handleNavigate}>
              <section id="events">
                <EventsTimeline />
              </section>
            </DepthSection>

            <DepthSection index={2} nextHref="#rsvp" showScrollCue={canScrollMore} onNavigate={handleNavigate}>
              <section id="venues">
                <VenueSection />
              </section>
            </DepthSection>

            <DepthSection index={3} nextHref="#footer" showScrollCue={canScrollMore} onNavigate={handleNavigate}>
              <section id="rsvp">
                <RSVPSection />
              </section>
            </DepthSection>

            <DepthSection index={4} showScrollCue={false}>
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
