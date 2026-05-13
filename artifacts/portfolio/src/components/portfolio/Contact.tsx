import { motion } from "framer-motion";
import { Mail, Github, Twitter, MessageSquare } from "lucide-react";
import { SiTiktok } from "react-icons/si";

export function Contact() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden bg-card/20 border-t border-white/5">
      {/* Background elements */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-8"
          >
            <MessageSquare className="text-primary w-8 h-8" />
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-5xl md:text-7xl font-bold mb-6 text-white"
          >
            Let's build the <br />
            <span className="text-primary glow-text">future together.</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground font-light mb-12 max-w-2xl mx-auto"
          >
            Based in Nigeria. Open to remote and international roles. If you're looking for a developer who ships, we should talk.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <a 
              href="mailto:code.devshalom@gmail.com" 
              className="flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium tracking-wide hover:bg-primary/90 transition-all shadow-[0_0_20px_hsl(var(--primary)/0.3)] hover:shadow-[0_0_40px_hsl(var(--primary)/0.6)] w-full sm:w-auto"
              data-interactive
            >
              <Mail size={20} />
              code.devshalom@gmail.com
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-20 flex items-center justify-center gap-8"
          >
            <SocialLink href="https://github.com/Dev-Shalom" icon={<Github />} label="GitHub" />
            <SocialLink href="https://twitter.com/iamshalom12" icon={<Twitter />} label="Twitter" />
            <SocialLink href="https://tiktok.com/@devshalom_" icon={<SiTiktok size={22} />} label="TikTok" />
          </motion.div>
        </div>
      </div>
      
      <div className="absolute bottom-6 left-0 right-0 text-center text-sm text-muted-foreground/50">
        © {new Date().getFullYear()} Uwagboe Shalom. Built for impact.
      </div>
    </section>
  );
}

function SocialLink({ href, icon, label }: { href: string, icon: React.ReactNode, label: string }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className="text-muted-foreground hover:text-primary transition-colors flex flex-col items-center gap-2 group"
      data-interactive
    >
      <div className="p-4 rounded-full bg-white/5 group-hover:bg-primary/10 border border-white/5 group-hover:border-primary/30 transition-all duration-300">
        {icon}
      </div>
      <span className="text-xs font-medium tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity">{label}</span>
    </a>
  );
}
