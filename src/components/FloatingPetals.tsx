"use client";

import { useState, useEffect, useMemo } from "react";

const COLORS = ["#C5A55A", "#E5D3AA", "#7A1F2B", "#5F1724"];

function seededRandom(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 49297;
  return x - Math.floor(x);
}

function generatePetals(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const r = seededRandom;
    return {
      id: i,
      size: 12 + r(i * 7 + 1) * 8,
      left: r(i * 13 + 2) * 100,
      duration: 15 + r(i * 17 + 3) * 15,
      delay: r(i * 23 + 4) * 15,
      opacity: 0.2 + r(i * 29 + 5) * 0.3,
      color: COLORS[Math.floor(r(i * 31 + 6) * COLORS.length)],
      swayAmount: 30 + r(i * 37 + 7) * 60,
      rotateEnd: 180 + r(i * 41 + 8) * 360,
    };
  });
}

const keyframesCSS = `
@keyframes petal-fall {
  0% {
    transform: translateY(-5vh) rotate(0deg);
  }
  100% {
    transform: translateY(105vh) rotate(var(--petal-rotate));
  }
}

@keyframes petal-sway {
  0%, 100% {
    margin-left: 0px;
  }
  25% {
    margin-left: var(--petal-sway);
  }
  75% {
    margin-left: calc(var(--petal-sway) * -1);
  }
}
`;

export default function FloatingPetals() {
  const [petalCount, setPetalCount] = useState(15);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    const update = () => setPetalCount(mq.matches ? 8 : 15);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const petals = useMemo(() => generatePetals(petalCount), [petalCount]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      <style dangerouslySetInnerHTML={{ __html: keyframesCSS }} />
      {petals.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.left}%`,
            top: "-20px",
            width: `${p.size}px`,
            height: `${p.size * 1.5}px`,
            borderRadius: "50%",
            backgroundColor: p.color,
            opacity: p.opacity,
            animation: `petal-fall ${p.duration}s linear ${p.delay}s infinite, petal-sway ${p.duration * 0.8}s ease-in-out ${p.delay}s infinite`,
            ["--petal-sway" as string]: `${p.swayAmount}px`,
            ["--petal-rotate" as string]: `${p.rotateEnd}deg`,
          }}
        />
      ))}
    </div>
  );
}
