import { motion } from "framer-motion";
import { useState } from "react";

const otherProjects = [
  {
    title: "Piano",
    tag: "Creative Coding",
    image: "/projects/piano.png",
    description: "An interactive browser based piano built for playful sound experiments and UI polish practice.",
    info: "Built purely for fun on a weekend to explore audio APIs in the browser."
  },
  {
    title: "Weather App",
    tag: "Frontend",
    image: "/projects/weather-app.png",
    description: "A fast, minimal weather forecasting app fetching live data with a clean, responsive interface.",
    info: "Powered by Vite for near instant reloads during development."
  },
  {
    title: "University Library Network",
    tag: "EdTech",
    image: "/projects/library-network.png",
    description: "A family of digital library systems built and deployed across multiple Nigerian university campuses.",
    info: "Grew from a single build into a reusable system now serving 4+ institutions."
  },
  {
    title: "Beam",
    tag: "Real-Time Systems",
    image: "/projects/beam.png",
    description: "A real-time messaging and notification system built to explore live data streaming and instant delivery.",
    info: "Focused on keeping connections fast and reliable under constant data flow."
  },
  {
    title: "Logistics Co",
    tag: "Logistics",
    image: "/projects/logistics-co.png",
    description: "A logistics coordination platform for tracking shipments, routes, and fleet activity in one place.",
    info: "Built to bring visibility into operations that are usually managed manually."
  },
  {
    title: "User Data Collection",
    tag: "Data / Analytics",
    image: "/projects/data-collection.png",
    description: "A structured data collection and analytics tool for gathering and visualizing user input at scale.",
    info: "Built to turn raw form submissions into clear, readable insight."
  }
];

function RevealCard({ project, index }: { project: typeof otherProjects[number]; index: number }) {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 1,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative rounded-2xl overflow-hidden glass-card aspect-[4/5] cursor-pointer"
      data-interactive
    >
      {imageError ? (
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-muted-foreground/50">
          <span className="font-heading font-medium tracking-widest uppercase">Preview</span>
        </div>
      ) : (
        <img
          src={project.image}
          alt={project.title}
          onError={() => setImageError(true)}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:brightness-[0.35]"
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent" />

      <div className="absolute top-5 left-5 z-10">
        <span className="px-3 py-1 text-[10px] uppercase tracking-widest font-semibold bg-background/70 backdrop-blur-md border border-white/10 rounded-full text-primary">
          {project.tag}
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-6 z-10">
        <h3 className="text-xl font-bold font-heading text-white mb-1 transition-transform duration-500 ease-out group-hover:-translate-y-1">
          {project.title}
        </h3>

        <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out">
          <div className="overflow-hidden">
            <p className="text-sm text-muted-foreground font-light mt-3 leading-relaxed">
              {project.description}
            </p>
            <p className="text-xs text-secondary font-medium mt-3 tracking-wide">
              {project.info}
            </p>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none border border-transparent group-hover:border-primary/40 rounded-2xl transition-colors duration-500 z-20" />
    </motion.div>
  );
}

export function MoreProjects() {
  return (
    <section id="more-projects" className="py-32 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[70vw] h-[400px] bg-secondary/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            More From <span className="text-secondary glow-text">GitHub</span>
          </h2>
          <p className="text-muted-foreground font-light">
            A few more builds from the archive. Hover to see what each one is about.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherProjects.map((project, index) => (
            <RevealCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
