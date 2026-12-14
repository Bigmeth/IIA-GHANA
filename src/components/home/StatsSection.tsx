"use client";
import { useEffect, useRef, useState } from "react";
import { Users, Award, BookOpen, Globe } from "lucide-react";

const stats = [
  { icon: Users,    value: 2500, suffix: "+", label: "Active Members",       description: "Professionals across Ghana" },
  { icon: Award,    value: 840,  suffix: "+", label: "Certified Auditors",   description: "CIA & other designations" },
  { icon: BookOpen, value: 120,  suffix: "+", label: "Training Programs",    description: "Delivered annually" },
  { icon: Globe,    value: 50,   suffix: "+", label: "Partner Organisations",description: "Public & private sector" },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref     = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const steps     = 50;
          const duration  = 1600;
          const increment = target / steps;
          let current     = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) { setCount(target); clearInterval(timer); }
            else                   { setCount(Math.floor(current)); }
          }, duration / steps);
        }
      },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export default function StatsSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map(({ icon: Icon, value, suffix, label, description }) => (
            <div
              key={label}
              className="stat-card p-7 text-center hover-lift cursor-default group"
            >
              <div className="w-12 h-12 bg-[var(--emerald)]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[var(--emerald)]/20 transition-colors">
                <Icon size={22} className="text-[var(--emerald)]" />
              </div>
              <div className="text-3xl font-bold text-[var(--navy)] mb-1 tabular-nums">
                <CountUp target={value} suffix={suffix} />
              </div>
              <div className="font-semibold text-[var(--navy)] text-sm mb-1">{label}</div>
              <div className="text-[var(--text-muted)] text-xs leading-relaxed">{description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
