import { useEffect } from "react";
import { motion } from "framer-motion";
import { Cursor } from "@/components/portfolio/Cursor";
import { ScrollProgress } from "@/components/portfolio/ScrollProgress";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Stats } from "@/components/portfolio/Stats";
import { Services } from "@/components/portfolio/Services";
import { TechStack } from "@/components/portfolio/TechStack";
import { Projects } from "@/components/portfolio/Projects";
import { MoreProjects } from "@/components/portfolio/MoreProjects";
import { Experience } from "@/components/portfolio/Experience";
import { Contact } from "@/components/portfolio/Contact";

export default function Home() {
  // Force dark mode
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <main className="bg-background text-foreground min-h-screen relative selection:bg-primary/30 selection:text-primary overflow-x-hidden">
      <Cursor />
      <ScrollProgress />
      
      {/* Global Grain Overlay */}
      <div 
        className="fixed inset-0 z-50 pointer-events-none opacity-[0.015]"
        style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Global Ambient Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Animated grid lines */}
        <div 
          className="absolute inset-0 animate-[pulse-opacity_8s_ease-in-out_infinite]"
          style={{ 
            backgroundImage: `linear-gradient(to right, hsl(var(--primary)/0.1) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--primary)/0.1) 1px, transparent 1px)`,
            backgroundSize: '40px 40px' 
          }} 
        />
        {/* Dim circular grid */}
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200vw] h-[200vw] max-w-[2000px] max-h-[2000px] opacity-[0.02] animate-[slow-rotate_60s_linear_infinite]"
          style={{
            backgroundImage: `radial-gradient(circle, transparent 20%, white 20%, white 21%, transparent 21%, transparent 40%, white 40%, white 41%, transparent 41%, transparent 60%, white 60%, white 61%, transparent 61%, transparent 80%, white 80%, white 81%, transparent 81%)`,
          }}
        />
        {/* Floating Orbs */}
        <div className="absolute top-[10%] left-[10%] w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] bg-primary/10 rounded-full blur-[120px] mix-blend-screen animate-[drift-1_20s_ease-in-out_infinite]" />
        <div className="absolute top-[40%] right-[5%] w-[30vw] h-[30vw] max-w-[500px] max-h-[500px] bg-secondary/10 rounded-full blur-[120px] mix-blend-screen animate-[drift-2_25s_ease-in-out_infinite]" />
        <div className="absolute bottom-[20%] left-[20%] w-[35vw] h-[35vw] max-w-[550px] max-h-[550px] bg-primary/5 rounded-full blur-[100px] mix-blend-screen animate-[drift-3_18s_ease-in-out_infinite]" />
      </div>

      <motion.div
        className="relative z-10"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <Hero />
        <About />
        <Stats />
        <Services />
        <TechStack />
        <Projects />
        <MoreProjects />
        <Experience />
        <Contact />
      </motion.div>
    </main>
  );
}
