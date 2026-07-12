"use client";

import { useEffect, useRef } from "react";

export default function MouseGradient() {
  const primaryRef = useRef<HTMLDivElement>(null);
  const accentRef = useRef<HTMLDivElement>(null);
  const cyanRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mouseX = -500;
    let mouseY = -500;
    let raf: number | null = null;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!raf) {
        raf = requestAnimationFrame(updateGradients);
      }
    };

    const updateGradients = () => {
      if (primaryRef.current) {
        primaryRef.current.style.background = `radial-gradient(700px at ${mouseX}px ${mouseY}px, rgba(59,130,246,0.08), transparent 70%)`;
      }
      if (accentRef.current) {
        accentRef.current.style.background = `radial-gradient(500px at ${mouseX - 40}px ${mouseY - 30}px, rgba(139,92,246,0.05), transparent 70%)`;
      }
      if (cyanRef.current) {
        cyanRef.current.style.background = `radial-gradient(400px at ${mouseX + 30}px ${mouseY + 20}px, rgba(6,182,212,0.04), transparent 70%)`;
      }
      raf = null;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div
        ref={primaryRef}
        className="fixed inset-0 pointer-events-none z-0 transition-none"
      />
      <div
        ref={accentRef}
        className="fixed inset-0 pointer-events-none z-0 transition-none"
      />
      <div
        ref={cyanRef}
        className="fixed inset-0 pointer-events-none z-0 transition-none"
      />
    </>
  );
}
