"use client";
import { useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";

export default function GlobalFeatures() {
  const pathname = usePathname();

  const onScroll = useCallback(() => {
    const doc     = document.documentElement;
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

  const initReveal = useCallback(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const initTilt = useCallback(() => {
    if (window.matchMedia("(hover:none)").matches) return;
    const cards = document.querySelectorAll<HTMLElement>(".tilt-card");
    const onMove = (e: MouseEvent) => {
      const card = e.currentTarget as HTMLElement;
      const rect = card.getBoundingClientRect();
      const x    = ((e.clientX - rect.left)  / rect.width  - 0.5) * 10;
      const y    = ((e.clientY - rect.top)   / rect.height - 0.5) * -10;
      card.style.transform  = `perspective(600px) rotateX(${y}deg) rotateY(${x}deg) scale(1.02)`;
      card.style.boxShadow  = `0 16px 40px rgba(91,191,62,0.18)`;
    };
    const onLeave = (e: MouseEvent) => {
      const card = e.currentTarget as HTMLElement;
      card.style.transform = "";
      card.style.boxShadow = "";
    };
    cards.forEach((card) => {
      card.addEventListener("mousemove",  onMove);
      card.addEventListener("mouseleave", onLeave);
    });
    return () => {
      cards.forEach((card) => {
        card.removeEventListener("mousemove",  onMove);
        card.removeEventListener("mouseleave", onLeave);
      });
    };
  }, []);

  useEffect(() => {
    // Reset all reveal elements so they animate fresh on this page
    document.querySelectorAll<HTMLElement>(".reveal").forEach(el => {
      el.classList.remove("is-visible");
    });

    const main = document.querySelector("main");
    if (main) main.classList.add("page-transition");

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Small delay to let the new page's DOM render before observing
    const timer = setTimeout(() => {
      const revealCleanup = initReveal();
      initTilt();
      return revealCleanup;
    }, 80);

    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
    };
  }, [pathname, onScroll, initReveal, initTilt]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      <div id="scroll-progress" aria-hidden="true" />
      <button id="back-to-top" onClick={scrollToTop} aria-label="Back to top" title="Back to top">
        <ArrowUp size={18} strokeWidth={2.5} color="white" />
      </button>
    </>
  );
}

/* â”€â”€ Toast helper — call from any client component â”€â”€ */
export function showToast(message: string, icon?: "success" | "info") {
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
    <div class="toast-dot">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
        stroke="${icon === "success" ? "#5BBF3E" : "#4A9FD4"}"
        stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        ${icon === "success"
          ? '<polyline points="20 6 9 17 4 12"/>'
          : '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>'}
      </svg>
    </div>
    <span>${message}</span>
  `;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("hiding");
    setTimeout(() => toast.remove(), 350);
  }, 3500);
}
