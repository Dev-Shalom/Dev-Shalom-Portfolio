import { motion } from "framer-motion";
import { useState } from "react";

export function About() {
  const [imageError, setImageError] = useState(false);
  
  return (
    <section id="about" className="py-32 relative overflow-hidden bg-secondary/5">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--secondary)/0.05),transparent_70%)] pointer-events-none" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold">About Me</h2>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-4 flex justify-center"
          >
            <div className="w-[200px] h-[200px] md:w-[280px] md:h-[280px] rounded-full p-1 border-[3px] border-primary shadow-[0_0_30px_hsl(var(--primary)/0.3)] animate-[pulse-scale_4s_ease-in-out_infinite] relative overflow-hidden group">
              {/* Replace /profile-photo.jpg with your actual photo — add it to artifacts/portfolio/public/ */}
              {imageError ? (
                <div className="w-full h-full rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-4xl font-heading font-bold text-primary">
                  US
                </div>
              ) : (
                <img 
                  src="/profile-photo.jpg" 
                  alt="Uwagboe Shalom" 
                  className="w-full h-full object-cover rounded-full"
                  onError={() => setImageError(true)}
                />
              )}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-8 flex flex-col items-center md:items-start text-center md:text-left space-y-6"
          >
            <h3 className="text-3xl md:text-4xl font-bold font-heading">Hey, I'm Shalom.</h3>
            <p className="text-lg text-muted-foreground font-light leading-relaxed">
              18 years old and turning 19 soon. A software developer and AI engineer from Nigeria, currently studying Computer Science at Igbinedion University. I have been building things on the internet for 3 years, from university library systems to AI automation pipelines.
            </p>
            <p className="text-lg text-muted-foreground font-light leading-relaxed">
              When I am not coding, I am gaming, listening to music, or thinking about the next thing to build. I am calm by nature, sharp by habit, and I genuinely love solving hard problems.
            </p>
            <p className="text-lg text-muted-foreground font-light leading-relaxed">
              My goal is simple: build software that makes a real difference. And eventually, games too.
            </p>
            <div className="flex flex-wrap gap-3 pt-4 justify-center md:justify-start">
              {["Calm & Focused", "Problem Solver", "Ship First"].map((tag) => (
                <span key={tag} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium tracking-wide text-white/80">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
