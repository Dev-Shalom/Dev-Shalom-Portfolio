import { motion, useScroll, useTransform, useMotionValue } from "framer-motion";
import { useEffect } from "react";
import { ThreeScene } from "./ThreeScene";

export function Hero() {
  const { scrollY } = useScroll();
  const rotateX = useTransform(scrollY, [0, 500], [0, 15]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const orb1X = useTransform(mouseX, [-500, 500], [-30, 30]);
  const orb1Y = useTransform(mouseY, [-500, 500], [-30, 30]);
  
  const orb2X = useTransform(mouseX, [-500, 500], [30, -30]);
  const orb2Y = useTransform(mouseY, [-500, 500], [30, -30]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - window.innerWidth / 2);
      mouseY.set(e.clientY - window.innerHeight / 2);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const uwagboe = "UWAGBOE".split("");
  const shalom = "SHALOM".split("");

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-20 pb-20">
      {/* Background elements */}
      <div className="absolute inset-0 z-0 overflow-hidden perspective-[1000px]">
        <motion.div 
          style={{ x: orb1X, y: orb1Y }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none animate-[drift-1_20s_ease-in-out_infinite]" 
        />
        <motion.div 
          style={{ x: orb2X, y: orb2Y }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[150px] mix-blend-screen pointer-events-none animate-[drift-2_25s_ease-in-out_infinite]" 
        />
      </div>

      <div className="container relative z-10 mx-auto px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-12">
        <div className="flex flex-col items-center md:items-start text-center md:text-left order-2 md:order-1">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm mb-8 animate-[pulse-ring_3s_ease-in-out_infinite]"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium tracking-wider text-primary/80 uppercase">Available for new opportunities</span>
          </motion.div>

          <motion.h1
            style={{ opacity }}
            className="font-heading text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tighter text-white mb-6 glow-text flex flex-col items-center md:items-start"
          >
            <div className="flex overflow-hidden pb-4">
              {uwagboe.map((char, i) => (
                <motion.span
                  key={`u-${i}`}
                  initial={{ opacity: 0, y: 80 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                >
                  {char}
                </motion.span>
              ))}
            </div>
            <div className="flex overflow-hidden text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary pb-4">
              {shalom.map((char, i) => (
                <motion.span
                  key={`s-${i}`}
                  initial={{ opacity: 0, y: 80 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: (uwagboe.length + i) * 0.04, ease: [0.16, 1, 0.3, 1] }}
                >
                  {char}
                </motion.span>
              ))}
            </div>
          </motion.h1>

          <motion.p
            style={{ rotateX, transformPerspective: 1000, opacity }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-xl md:text-2xl text-muted-foreground max-w-2xl font-light mb-12 origin-top"
          >
            Software Developer & AI Engineer. I build things that work, automate the rest, and ship before most people finish planning.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <a
              href="#projects"
              className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-medium tracking-wide hover:bg-primary/90 transition-colors shadow-[0_0_20px_hsl(var(--primary)/0.3)] hover:shadow-[0_0_30px_hsl(var(--primary)/0.5)] text-center"
              data-interactive
            >
              Explore My Work
            </a>
            <a
              href="#contact"
              className="px-8 py-4 bg-transparent text-white border border-white/20 rounded-lg font-medium tracking-wide hover:bg-white/5 transition-colors text-center"
              data-interactive
            >
              Get In Touch
            </a>
          </motion.div>
        </div>

        <div className="flex justify-center items-center order-1 md:order-2 relative h-[250px] md:h-[400px]">
          <ThreeScene />
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-muted-foreground uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-white/20 overflow-hidden relative">
          <motion.div 
            className="absolute top-0 left-0 w-full h-1/2 bg-primary"
            animate={{ top: ["-50%", "100%"] }}
            transition={{ repeat: Infinity, duration: 2, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
      </motion.div>
    </section>
  );
}
