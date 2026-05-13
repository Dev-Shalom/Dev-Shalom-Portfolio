import { motion, useInView } from "framer-motion";
import { useEffect, useState, useRef } from "react";

function useCountUp(end: number, duration: number, isInView: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // easeOutQuart
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeProgress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration, isInView]);

  return count;
}

function StatCard({ number, label, isString = false, index }: { number: number | string, label: string, isString?: boolean, index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const count = useCountUp(typeof number === 'number' ? number : 0, 2000, isInView);
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.7 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ type: "spring", stiffness: 100, damping: 20, delay: index * 0.08 }}
      className="glass-card rounded-3xl p-8 flex flex-col items-center justify-center text-center relative overflow-hidden"
    >
      <div className="text-6xl md:text-7xl font-heading font-bold text-primary glow-text mb-4">
        {isString ? number : `${count}+`}
      </div>
      <div className="text-sm text-muted-foreground uppercase tracking-widest font-medium">
        {label}
      </div>
    </motion.div>
  );
}

export function Stats() {
  return (
    <section className="py-24 relative border-y border-white/5 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <StatCard index={0} number={3} label="Years in Tech" />
          <StatCard index={1} number={15} label="Projects Shipped" />
          <StatCard index={2} number={2} label="Universities Served" />
          <StatCard index={3} number="3rd" label="Place Hackathon" isString />
        </div>
      </div>
    </section>
  );
}
