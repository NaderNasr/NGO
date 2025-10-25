import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

interface StatCardProps {
  value: number;
  label: string;
  suffix?: string;
  index: number;
}

function StatCard({ value, label, suffix = "", index }: StatCardProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;
    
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
  }, [value, isInView]);

  return (
    <motion.div 
      ref={ref}
      className="text-center" 
      data-testid={`stat-${label.toLowerCase().replace(/\s+/g, '-')}`}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <motion.div 
        className="text-5xl md:text-6xl font-bold text-primary mb-2 font-serif"
        initial={{ scale: 0.5 }}
        animate={isInView ? { scale: 1 } : { scale: 0.5 }}
        transition={{ duration: 0.5, delay: index * 0.1 + 0.2, type: "spring", stiffness: 200 }}
      >
        {count.toLocaleString()}{suffix}
      </motion.div>
      <div className="text-lg text-muted-foreground font-medium">{label}</div>
    </motion.div>
  );
}

export default function ImpactStats() {
  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          <StatCard value={500} label="Youth Served" suffix="+" index={0} />
          <StatCard value={25} label="Programs Completed" index={1} />
          <StatCard value={40} label="Partner Organizations" suffix="+" index={2} />
          <StatCard value={92} label="Success Rate" suffix="%" index={3} />
        </div>
      </div>
    </section>
  );
}
