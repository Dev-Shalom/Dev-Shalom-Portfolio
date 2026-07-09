import { motion } from "framer-motion";

const experiences = [
  {
    role: "Intern, Technical Support Department",
    company: "NNPC, Benin City, Edo State",
    period: "Present",
    description: "Currently interning with the Technical Support Department, gaining hands on exposure to enterprise IT operations, systems support, and real world technical problem solving.",
    highlights: ["Enterprise level technical exposure", "Hands on IT support experience"]
  },
  {
    role: "Software Developer & AI Engineer",
    company: "Freelance & Independent",
    period: "2021 — Present",
    description: "Building software across web, AI, and automation for diverse clients. Delivering full-stack solutions, custom automation pipelines, and intelligent systems.",
    highlights: ["3+ years of professional development", "Diverse portfolio of real world deployments"]
  },
  {
    role: "Lead Developer",
    company: "Igbinedion University E-Library",
    period: "2023",
    description: "Architected and built the full digital library system for Igbinedion University. A production system currently used by real students.",
    highlights: ["Production deployment", "High-scale user base"]
  },
  {
    role: "Computer Science Student (200L)",
    company: "Igbinedion University, Okada",
    period: "Ongoing",
    description: "Combining formal computer science education with aggressive practical application and self-directed learning.",
    highlights: ["3rd Place Winner - University Hackathon"]
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-4">
            <div className="sticky top-32">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                className="font-heading text-4xl md:text-5xl font-bold mb-6"
              >
                Experience & <br />
                <span className="text-secondary glow-text">Evolution</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 1.1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="text-muted-foreground font-light"
              >
                My trajectory so far. Building production systems while studying, moving fast, and constantly expanding my domain expertise.
              </motion.p>
            </div>
          </div>

          <div className="lg:col-span-8 relative">
            {/* Timeline line */}
            <motion.div 
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-0 lg:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-secondary/20 to-transparent origin-top" 
            />

            <div className="space-y-16 lg:pl-20 pl-8 relative">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ 
                    duration: 1.1, 
                    delay: index * 0.15, 
                    type: "spring", stiffness: 60, damping: 20 
                  }}
                  className="relative group"
                >
                  {/* Timeline node */}
                  <div className="absolute -left-8 lg:-left-20 w-4 h-4 rounded-full bg-background border-2 border-primary top-1.5 shadow-[0_0_10px_hsl(var(--primary))] group-hover:scale-125 transition-transform duration-500 ease-out" />
                  
                  <div className="glass-card p-8 rounded-2xl border-l-2 border-l-primary/30 hover:border-l-primary transition-colors duration-500">
                    <span className="text-sm font-mono text-primary/80 mb-2 block">{exp.period}</span>
                    <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
                    <h4 className="text-lg text-secondary mb-4">{exp.company}</h4>
                    <p className="text-muted-foreground font-light mb-6">
                      {exp.description}
                    </p>
                    <ul className="space-y-2">
                      {exp.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-center gap-3 text-sm text-white/80">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
