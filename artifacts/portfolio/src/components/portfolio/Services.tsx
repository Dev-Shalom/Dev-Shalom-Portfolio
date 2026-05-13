import { motion } from "framer-motion";
import { Code2, Zap, Layers } from "lucide-react";

const services = [
  {
    title: "Full-Stack Web Development",
    description: "From interactive frontends to solid backends. I build web experiences that are fast, reliable, and ready for real users.",
    icon: Code2
  },
  {
    title: "AI & Automation Engineering",
    description: "I wire up intelligent systems using OpenAI, Make, n8n and Python to create pipelines that work while you sleep.",
    icon: Zap
  },
  {
    title: "System Architecture",
    description: "Whether it's a library platform for thousands or a logistics backend for daily ops, I design systems that scale.",
    icon: Layers
  }
];

export function Services() {
  return (
    <section id="services" className="py-32 relative bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          className="text-center mb-20"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold">
            What I <span className="text-primary glow-text">Build</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card rounded-3xl p-8 group hover:-translate-y-2 transition-all duration-300 hover:border-primary/50 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-8 relative group-hover:scale-110 transition-transform duration-300">
                  <div className="absolute inset-0 rounded-full bg-primary/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Icon className="w-8 h-8 text-primary relative z-10" />
                </div>
                
                <h3 className="text-2xl font-bold font-heading mb-4 text-white">{service.title}</h3>
                <p className="text-muted-foreground font-light leading-relaxed relative z-10">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
