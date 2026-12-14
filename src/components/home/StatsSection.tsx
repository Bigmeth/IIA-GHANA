"use client";
import { useEffect, useRef, useState } from "react";
import { Users, Award, BookOpen, Briefcase } from "lucide-react";

const stats = [
  { icon: Users,     value: 2500, suffix: "+", label: "Active Members",      sub: "Across Ghana" },
  { icon: Award,     value: 840,  suffix: "+", label: "Certified Auditors",  sub: "CIA & specialisations" },
  { icon: BookOpen,  value: 120,  suffix: "+", label: "Annual Programmes",   sub: "CPE & workshops" },
  { icon: Briefcase, value: 30,   suffix: "+", label: "Years of Excellence", sub: "Est. 1992" },
];

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const fired = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !fired.current) {
        fired.current = true;
        const steps = 48, ms = 1400;
        let i = 0;
        const t = setInterval(() => {
          i++;
          setN(Math.round((to / steps) * i));
          if (i >= steps) { setN(to); clearInterval(t); }
        }, ms / steps);
      }
    }, { threshold: 0.4 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to]);
  return <strong ref={ref as React.RefObject<HTMLElement>}>{n.toLocaleString()}{suffix}</strong>;
}

export default function StatsSection() {
  return (
    <section style={{ background: "var(--offwhite)", borderBottom: "1px solid var(--border)", paddingTop: 64, paddingBottom: 64 }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 1, background: "var(--border)", borderRadius: 18, overflow: "hidden" }}
          className="stats-grid">
          {stats.map(({ icon: Icon, value, suffix, label, sub }) => (
            <div key={label} style={{ background: "white", padding: "32px 28px", display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ width: 42, height: 42, borderRadius: 11,
                background: "var(--blue-pale)",
                display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon size={20} strokeWidth={1.75} style={{ color: "var(--blue-dark)" }} />
              </div>
              <div>
                <div style={{ fontSize: "2rem", fontWeight: 700, letterSpacing: "-0.03em", color: "var(--navy)", lineHeight: 1 }}>
                  <CountUp to={value} suffix={suffix} />
                </div>
                <div style={{ fontWeight: 600, color: "var(--navy)", fontSize: "0.875rem", marginTop: 6, marginBottom: 2 }}>{label}</div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.8125rem" }}>{sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
