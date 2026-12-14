"use client";
import { useEffect, useCallback } from "react";
import { ArrowUp, CheckCircle } from "lucide-react";

/* ─────────────────────────────────────────────
   GLOBAL FEATURES — single lightweight component
   • Scroll progress bar
   • Back to top button
   • Scroll reveal (IntersectionObserver)
   • 3D card tilt (pointer devices only)
   • Page fade transition
   ───────────────────────────────────────────── */
export default function GlobalFeatures() {

  /* ── Scroll progress bar + back-to-top visibility ── */
  const onScroll = useCallback(() => {
    const doc   = document.documentElement;
    const scrolled = doc.scrollTop || document.body.scrollTop;
    const total    = doc.scrollHeight - doc.clientHeight;
    const pct      = total > 0 ? scrolled / total : 0;

    const bar = document.getElementById("scroll-progress");
    if (bar) bar.style.transform = `scaleX(${pct})`;

    const btn = document.getElementById("back-to-top");
    if (btn) {
      if (scrolled > 400) btn.classList.add("visible");
      else                btn.classList.remove("visible");
    }
  }, []);

  /* ── Scroll reveal via IntersectionObserver ── */
  const initReveal = useCallback(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    if (!els.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target); // fire once only
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  /* ── 3D tilt on cards (pointer:fine = mouse, not touch) ── */
  const initTilt = useCallback(() => {
    if (window.matchMedia("(hover:none)").matches) return; // skip touch devices

    const cards = document.querySelectorAll<HTMLElement>(".tilt-card");

    const onMove = (e: MouseEvent) => {
      const card = e.currentTarget as HTMLElement;
      const rect = card.getBoundingClientRect();
      const x    = ((e.clientX - rect.left) / rect.width  - 0.5) * 10;
      const y    = ((e.clientY - rect.top)  / rect.height - 0.5) * -10;
      card.style.transform = `perspective(600px) rotateX(${y}deg) rotateY(${x}deg) scale(1.02)`;
      card.style.boxShadow = `0 16px 40px rgba(91,191,62,0.18)`;
    };
    const onLeave = (e: MouseEvent) => {
      const card = e.currentTarget as HTMLElement;
      card.style.transform = "";
      card.style.boxShadow = "";
    };

    cards.forEach((card) => {
      card.addEventListener("mousemove", onMove);
      card.addEventListener("mouseleave", onLeave);
    });

    return () => {
      cards.forEach((card) => {
        card.removeEventListener("mousemove", onMove);
        card.removeEventListener("mouseleave", onLeave);
      });
    };
  }, []);

  useEffect(() => {
    // Add page transition class to main
    const main = document.querySelector("main");
    if (main) main.classList.add("page-transition");

    // Scroll listener
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // run once on load

    // Reveal — slight delay so DOM settles
    const revealCleanup  = initReveal();
    // Tilt — slight delay so all cards are in DOM
    const tiltCleanup   = initTilt();

    // Re-run reveal & tilt after a tick (dynamic content)
    const timer = setTimeout(() => {
      initReveal();
      initTilt();
    }, 300);

    return () => {
      window.removeEventListener("scroll", onScroll);
      revealCleanup?.();
      tiltCleanup?.();
      clearTimeout(timer);
    };
  }, [onScroll, initReveal, initTilt]);

  /* ── Back to top click ── */
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Scroll progress bar */}
      <div id="scroll-progress" aria-hidden="true" />

      {/* Back to top button */}
      <button
        id="back-to-top"
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
      >
        <ArrowUp size={18} strokeWidth={2.5} color="white" />
      </button>
    </>
  );
}

/* ─────────────────────────────────────────────
   TOAST — exported separately so any component
   can call showToast()
   ───────────────────────────────────────────── */
export function showToast(message: string, icon?: "success" | "info") {
  // Remove any existing toast
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
    <div class="toast-dot">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${icon === "success" ? "#5BBF3E" : "#4A9FD4"}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        ${icon === "success"
          ? '<polyline points="20 6 9 17 4 12"/>'
          : '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>'}
      </svg>
    </div>
    <span>${message}</span>
  `;
  document.body.appendChild(toast);

  // Auto-dismiss after 3.5s
  setTimeout(() => {
    toast.classList.add("hiding");
    setTimeout(() => toast.remove(), 350);
  }, 3500);
}
