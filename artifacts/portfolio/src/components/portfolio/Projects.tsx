import { motion, useMotionValue, useTransform } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { useRef, useState } from "react";

const projects = [
  {
    title: "Edo Secure AI",
    category: "AI / Security",
    description: "An AI-powered security system. Intelligent, automated, real-world security infrastructure.",
    image: "/projects/edo-secure.png",
    tech: ["Python", "OpenAI", "React", "Node.js"],
  },
  {
    title: "Smart Transport",
    category: "Logistics",
    description: "A digital transport management system optimizing routes, logistics, and operational efficiency.",
    image: "/projects/smart-transport.png",
    tech: ["React", "Firebase", "Make"],
  },
  {
    title: "IUO E-Library",
    category: "EdTech",
    description: "Full digital library system for Igbinedion University. Built for real students, deployed for real use.",
    image: "/projects/iuo-library.png",
    tech: ["PHP", "JavaScript", "SQL"],
  },
  {
    title: "YouTube Shorts Pipeline",
    category: "Automation / AI",
    description: "An automated pipeline for generating and publishing YouTube Shorts content using AI.",
    image: "/projects/yt-pipeline.png",
    tech: ["Python", "n8n", "OpenAI API"],
  },
  {
    title: "Swift Logistics",
    category: "Backend",
    description: "A comprehensive logistics and delivery management backend system.",
    image: "/projects/swift-logistics.png",
    tech: ["Node.js", "Supabase"],
  },
  {
    title: "SPAI Site",
    category: "Web",
    description: "Sleek, performant web presence for an emerging AI brand and product suite.",
    image: "/projects/spai.png",
    tech: ["React", "TailwindCSS"],
  },
  {
    title: "Video Engine",
    category: "Backend",
    description: "A backend engine for video processing and automation workflows.",
    image: "/projects/video-engine.png",
    tech: ["Python", "FFmpeg"],
  },
  {
    title: "PrimeCo Industry",
    category: "Enterprise",
    description: "Industrial and enterprise-grade web project for manufacturing tracking.",
    image: "/projects/primeco.png",
    tech: ["React", "PHP", "MySQL"],
  }
];

function TiltProjectCard({ project, index }: { project: any, index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-300, 300], [10, -10]);
  const rotateY = useTransform(x, [-300, 300], [-10, 10]);
  
  const [imageError, setImageError] = useState(false);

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
      style={{ perspective: 1500 }}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ 
        duration: 1.1, 
        delay: index * 0.07, 
        ease: [0.16, 1, 0.3, 1],
        type: "spring", stiffness: 60, damping: 20
      }}
      className="h-full"
    >
      <motion.div
        style={{ rotateX, rotateY }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover="hover"
        className="group relative rounded-3xl overflow-hidden glass-card h-full flex flex-col cursor-pointer"
      >
        <div className="aspect-[16/9] overflow-hidden relative shrink-0 bg-background/50">
          <div className="absolute inset-0 bg-background/20 z-10 transition-opacity duration-500 group-hover:opacity-0" />
          
          {imageError ? (
            <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-muted-foreground/50">
              <span className="font-heading font-medium tracking-widest uppercase">Preview</span>
            </div>
          ) : (
            <img 
              src={project.image} 
              alt={project.title}
              onError={() => setImageError(true)}
              className="w-full h-full object-cover transition-transform duration-[0.8s] ease-out group-hover:scale-[1.08]"
            />
          )}
          
          {/* Tech badges overlaid on image */}
          <div className="absolute top-4 left-4 z-20 flex flex-wrap gap-2">
            {project.tech.map((tech: string) => (
              <span key={tech} className="px-3 py-1 text-[10px] uppercase tracking-wider font-semibold bg-background/80 backdrop-blur-md border border-white/10 rounded-full text-white">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="p-8 relative z-20 bg-gradient-to-t from-card to-card/95 border-t border-white/5 flex-1 flex flex-col">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-primary text-sm font-medium tracking-widest uppercase mb-2">{project.category}</p>
              <h3 className="text-2xl font-bold font-heading text-white group-hover:text-primary transition-colors">{project.title}</h3>
            </div>
            <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-4 group-hover:translate-x-0 duration-500 ease-out">
              <a href="https://github.com/Dev-Shalom" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-white/10 hover:text-primary transition-colors" data-interactive>
                <Github size={18} />
              </a>
            </div>
          </div>
          <p className="text-muted-foreground font-light line-clamp-2 mt-auto">
            {project.description}
          </p>
        </div>
        
        {/* Hover glow effect */}
        <div className="absolute inset-0 pointer-events-none border-2 border-transparent group-hover:border-primary/20 rounded-3xl transition-colors duration-500 z-30" />
        
        {/* Shine glare effect */}
        <motion.div 
          className="absolute inset-0 z-40 pointer-events-none opacity-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent"
          variants={{
            hover: { opacity: 1, x: ['-100%', '100%'] }
          }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="mb-20">
          <motion.h2 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading text-5xl md:text-7xl font-bold mb-6 text-white/10"
            style={{ WebkitTextStroke: "1px rgba(255,255,255,0.2)" }}
          >
            SYSTEMS <span className="text-primary glow-text" style={{ WebkitTextStroke: "0" }}>SHIPPED</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, index) => (
            <TiltProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
