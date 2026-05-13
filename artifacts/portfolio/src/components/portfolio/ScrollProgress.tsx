import { motion, useScroll } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-primary/20 z-[100] transform origin-left"
      style={{ scaleX: scrollYProgress }}
    >
      <div className="absolute top-0 right-0 w-8 h-full bg-primary shadow-[0_0_10px_2px_hsl(var(--primary))] animate-pulse glow-border" />
    </motion.div>
  );
}
