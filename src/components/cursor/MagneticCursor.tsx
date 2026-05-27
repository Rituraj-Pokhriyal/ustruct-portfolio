"use client";

import { useEffect, useRef, useState } from "react";

type CursorState = "default" | "hover-link" | "hover-button" | "hover-card" | "hover-quote" | "drag";

export default function MagneticCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const ringLabelRef = useRef<HTMLSpanElement>(null);
  const [cursorState, setCursorState] = useState<CursorState>("default");
  const [isVisible, setIsVisible] = useState(false);

  // Lerp positions
  const ringPos = useRef({ x: 0, y: 0 });
  const targetPos = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    // Only show on pointer-fine devices
    if (!window.matchMedia("(pointer: fine)").matches) return;

    setIsVisible(true);

    const updateMouse = (e: MouseEvent) => {
      targetPos.current = { x: e.clientX, y: e.clientY };

      // Dot follows instantly
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
      }
    };

    const animate = () => {
      ringPos.current.x += (targetPos.current.x - ringPos.current.x) * 0.12;
      ringPos.current.y += (targetPos.current.y - ringPos.current.y) * 0.12;

      if (ringRef.current) {
        const size = cursorState === "hover-card" ? 80 :
          cursorState === "hover-button" ? 70 :
          cursorState === "hover-link" ? 60 : 40;
        ringRef.current.style.transform = `translate(${ringPos.current.x - size / 2}px, ${ringPos.current.y - size / 2}px)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    // Detect element types
    const handleHover = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target.closest("[data-cursor='card']")) {
        setCursorState("hover-card");
      } else if (target.closest("[data-cursor='quote']")) {
        setCursorState("hover-quote");
      } else if (target.closest("button, [data-cursor='button']")) {
        setCursorState("hover-button");
      } else if (target.closest("a, [data-cursor='link']")) {
        setCursorState("hover-link");
      } else {
        setCursorState("default");
      }
    };

    const handleLeave = () => setCursorState("default");

    document.addEventListener("mousemove", updateMouse);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseover", handleHover);
    document.addEventListener("mouseout", handleLeave);

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", updateMouse);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseover", handleHover);
      document.removeEventListener("mouseout", handleLeave);
      cancelAnimationFrame(rafRef.current);
    };
  }, [cursorState]);

  if (!isVisible) return null;

  const ringSize =
    cursorState === "hover-card" ? 80 :
    cursorState === "hover-button" ? 70 :
    cursorState === "hover-link" ? 60 : 40;

  const ringLabel =
    cursorState === "hover-card" ? "VIEW" :
    cursorState === "hover-button" ? "CLICK" :
    cursorState === "hover-quote" ? "READ" :
    cursorState === "hover-link" ? "" : "";

  const ringBg =
    cursorState === "hover-card" ? "rgba(30, 144, 255, 0.1)" :
    cursorState === "hover-button" ? "rgba(255, 107, 26, 0.1)" : "transparent";

  return (
    <>
      {/* Inner dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
        style={{
          width: cursorState === "hover-link" || cursorState === "hover-card" ? 0 : 8,
          height: cursorState === "hover-link" || cursorState === "hover-card" ? 0 : 8,
          borderRadius: "50%",
          backgroundColor: "#FF6B1A",
          transition: "width 200ms, height 200ms, background-color 200ms",
        }}
      />

      {/* Outer ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998] flex items-center justify-center"
        style={{
          width: ringSize,
          height: ringSize,
          borderRadius: "50%",
          border: `1.5px solid ${cursorState === "hover-button" ? "#FF6B1A" : "#1E90FF"}`,
          backgroundColor: ringBg,
          transition: "width 300ms cubic-bezier(0.16,1,0.3,1), height 300ms cubic-bezier(0.16,1,0.3,1), border-color 200ms, background-color 200ms",
        }}
      >
        {ringLabel && (
          <span
            ref={ringLabelRef}
            style={{
              fontSize: 10,
              fontFamily: "var(--font-space-grotesk)",
              fontWeight: 700,
              letterSpacing: "0.1em",
              color: cursorState === "hover-button" ? "#FF6B1A" : "#4FAEFF",
            }}
          >
            {ringLabel}
          </span>
        )}
      </div>
    </>
  );
}
