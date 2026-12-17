"use client";
import { useEffect, useRef, useState } from "react";
import { Users, Award, BookOpen, Briefcase } from "lucide-react";

const stats = [
  { icon: Users,     value: 2500, suffix: "+", label: "Active Members",      sub: "Across Ghana",           bg: "var(--green-pale)",  color: "var(--green-dark)" },
  { icon: Award,     value: 840,  suffix: "+", label: "Certified Auditors",  sub: "CIA & specialisations",  bg: "var(--navy-pale)",   color: "var(--navy)" },
  { icon: BookOpen,  value: 120,  suffix: "+", label: "Annual Programmes",   sub: "CPE & workshops",        bg: "var(--green-pale)",  color: "var(--green-dark)" },
  { icon: Briefcase, value: 25,   suffix: "",  label: "Years of Excellence", sub: "Est. 2001",              bg: "var(--navy-pale)",   color: "var(--navy)" },
];

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const [n, setN] = useState(0);
  const ref   = useRef<HTMLElement>(null);
  const fired = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !fired.current) {
        fired.current = true;
        const steps = 52, ms = 1600;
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
    <section style={{ background: "white", paddingTop: 72, paddingBottom: 72, borderBottom: "1px solid var(--border)", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/slides/slide-5.jpg" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", opacity: 0.14 }} />
      </div>
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div
          className="stagger-parent"
          style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 1,
            background: "var(--border)", borderRadius: 20, overflow: "hidden" }}
        >
          {stats.map(({ icon: Icon, value, suffix, label, sub, bg, color }) => (
            <div
              key={label}
              className="reveal tilt-card"
              style={{ background: "white", padding: "32px 24px", display: "flex", flexDirection: "column", gap: 14 }}
            >
              <div style={{ width: 44, height: 44, borderRadius: 12, background: bg,
                display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon size={21} strokeWidth={1.75} style={{ color }} />
              </div>
              <div>
                <div style={{ fontSize: "2.1rem", fontWeight: 800, letterSpacing: "-0.03em", color: "var(--navy)", lineHeight: 1 }}>
                  <CountUp to={value} suffix={suffix} />
                </div>
                <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.875rem", marginTop: 7, marginBottom: 2 }}>{label}</div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.8125rem" }}>{sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
