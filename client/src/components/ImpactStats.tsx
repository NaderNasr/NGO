import { useState, useEffect } from "react";

interface StatCardProps {
  value: number;
  label: string;
  suffix?: string;
}

function StatCard({ value, label, suffix = "" }: StatCardProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <div className="text-center" data-testid={`stat-${label.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="text-5xl md:text-6xl font-bold text-primary mb-2 font-serif">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-lg text-muted-foreground font-medium">{label}</div>
    </div>
  );
}

export default function ImpactStats() {
  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          <StatCard value={500} label="Youth Served" suffix="+" />
          <StatCard value={25} label="Programs Completed" />
          <StatCard value={40} label="Partner Organizations" suffix="+" />
          <StatCard value={92} label="Success Rate" suffix="%" />
        </div>
      </div>
    </section>
  );
}
