import { motion, useMotionValue, useTransform } from "framer-motion";
import { SiPython, SiReact, SiJavascript, SiHtml5, SiCss, SiPhp, SiFirebase, SiSupabase, SiNodedotjs, SiGit, SiVite } from "react-icons/si";
import { useRef } from "react";

const skills = [
  { name: "React", icon: SiReact, category: "Frontend" },
  { name: "JavaScript", icon: SiJavascript, category: "Frontend" },
  { name: "HTML5", icon: SiHtml5, category: "Frontend" },
  { name: "CSS3", icon: SiCss, category: "Frontend" },
  { name: "Python", icon: SiPython, category: "Backend & AI" },
  { name: "PHP", icon: SiPhp, category: "Backend" },
  { name: "Node.js", icon: SiNodedotjs, category: "Backend" },
  { name: "Firebase", icon: SiFirebase, category: "Database" },
  { name: "Supabase", icon: SiSupabase, category: "Database" },
  { name: "Git", icon: SiGit, category: "Tools" },
  { name: "Vite", icon: SiVite, category: "Tools" },
];

function TiltCard({ children, delay }: { children: React.ReactNode; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      style={{ perspective: 1000 }}
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ 
        duration: 0.9, 
        delay, 
        ease: [0.16, 1, 0.3, 1],
        type: "spring", stiffness: 60, damping: 20
      }}
      className="h-full"
    >
      <motion.div
        style={{ rotateX, rotateY }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center gap-4 group h-full cursor-pointer transition-shadow duration-300 hover:shadow-[0_0_30px_hsl(var(--primary)/0.2)]"
        data-interactive
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export function TechStack() {
  const centerIndex = Math.floor(skills.length / 2);

  return (
    <section id="tech-stack" className="py-32 relative overflow-hidden">
      {/* Background Marquee */}
      <div className="absolute top-1/3 left-0 right-0 overflow-hidden whitespace-nowrap opacity-[0.04] pointer-events-none select-none -z-10 flex text-9xl font-bold font-heading">
        <div className="animate-[marquee_60s_linear_infinite] inline-block shrink-0">
          REACT NODE.JS PYTHON SUPABASE FIREBASE JAVASCRIPT PHP HTML CSS GIT VITE 
        </div>
        <div className="animate-[marquee_60s_linear_infinite] inline-block shrink-0">
          REACT NODE.JS PYTHON SUPABASE FIREBASE JAVASCRIPT PHP HTML CSS GIT VITE 
        </div>
      </div>

      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading text-4xl md:text-5xl font-bold mb-6"
          >
            Neural <span className="text-primary glow-text">Pathways</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1.1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg text-muted-foreground max-w-2xl font-light"
          >
            The core architecture of my builds. A constantly evolving stack tailored for speed, scale, and intelligence.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 max-w-5xl mx-auto">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            // Calculate distance from center to stagger from center outward
            const distance = Math.abs(index - centerIndex);
            const delay = distance * 0.07;
            
            return (
              <TiltCard key={skill.name} delay={delay}>
                <div className="text-4xl text-muted-foreground group-hover:text-primary group-hover:drop-shadow-[0_0_15px_hsl(var(--primary))] transition-all duration-500">
                  <Icon />
                </div>
                <div className="text-center">
                  <p className="font-medium text-sm text-foreground">{skill.name}</p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider mt-1">{skill.category}</p>
                </div>
              </TiltCard>
            );
          })}
        </div>

        {/* Workflow Automation callout */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 max-w-3xl mx-auto glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-50" />
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <h3 className="font-heading text-2xl font-bold mb-4">Automation Engineering</h3>
              <p className="text-muted-foreground font-light">
                Beyond writing code, I engineer systems that run themselves. Using tools like <strong className="text-white">Make (Integromat)</strong>, <strong className="text-white">n8n</strong>, and <strong className="text-white">OpenAI API</strong> to build autonomous pipelines that save hundreds of hours.
              </p>
            </div>
            <div className="w-24 h-24 rounded-full border-2 border-primary border-dashed flex items-center justify-center animate-[spin_10s_linear_infinite]">
              <div className="w-16 h-16 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center animate-[spin_5s_linear_infinite_reverse]">
                <div className="w-2 h-2 bg-primary rounded-full glow-border" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
