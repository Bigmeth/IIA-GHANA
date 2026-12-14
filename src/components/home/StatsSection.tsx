"use client";
import { useEffect, useRef, useState } from "react";
import { Users, Award, BookOpen, Globe } from "lucide-react";

const stats = [
  { icon: Users, value: 2500, suffix: "+", label: "Active Members", description: "Professionals across Ghana" },
  { icon: Award, value: 840, suffix: "+", label: "Certified Auditors", description: "CIA & other designations" },
  { icon: BookOpen, value: 120, suffix: "+", label: "Training Programs", description: "Annually delivered" },
  { icon: Globe, value: 50, suffix: "+", label: "Partner Organisations", description: "Public & private sector" },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1800;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function StatsSection() {
  return (
    <section className="py-20 bg-white relative">
      {/* Top accent line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-[var(--emerald)] to-[var(--gold)] rounded-full" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map(({ icon: Icon, value, suffix, label, description }, i) => (
            <div
              key={label}
              className="group stat-card p-8 text-center hover-lift cursor-default"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="w-14 h-14 bg-gradient-to-br from-[var(--emerald)]/15 to-[var(--emerald)]/5 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:from-[var(--emerald)]/25 transition-all">
                <Icon size={24} className="text-[var(--emerald)]" />
              </div>
              <div className="text-4xl font-bold text-[var(--navy)] mb-2 tabular-nums">
                <CountUp target={value} suffix={suffix} />
              </div>
              <div className="font-semibold text-[var(--navy)] mb-1 text-sm">{label}</div>
              <div className="text-[var(--text-muted)] text-xs">{description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
