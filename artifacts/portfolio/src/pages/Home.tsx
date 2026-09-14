import { useEffect } from "react";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import {
  EASE,
  MaskedLine,
  Reveal,
  RevealItem,
  ScrollProgress,
  motion,
  stagger,
  useEntryVariants,
} from "@/components/portfolio/motion";

const projects = [
  {
    number: "01",
    title: "Library Management System",
    type: "Shipped product",
    description:
      "A database-backed library system for catalogs, borrowing records, and student accounts. Deployed for four institutions with separate data and workflows.",
    stack: ["JavaScript", "HTML/CSS", "Database"],
    image: "/projects/iuo-library.png",
    href: "https://github.com/Dev-Shalom",
  },
  {
    number: "02",
    title: "YouTube Shorts Pipeline",
    type: "Automation workflow",
    description:
      "An end-to-end workflow that moves a Short from an idea to a published video, combining AI content generation, assembly, and the YouTube API.",
    stack: ["Automation", "YouTube API", "AI generation"],
    image: "/projects/yt-pipeline.png",
    href: "https://github.com/Dev-Shalom",
  },
  {
    number: "03",
    title: "Edo Secure AI",
    type: "In progress",
    description:
      "A computer-vision surveillance system exploring live camera and drone feeds, with automatic alerts for suspicious activity.",
    stack: ["Python", "OpenCV", "Computer vision"],
    image: "/projects/edo-secure.png",
    href: "https://github.com/Dev-Shalom",
  },
];

const capabilities = [
  "Full-stack web applications",
  "AI-powered tools and chatbots",
  "Workflow automation with Make and n8n",
  "Computer vision experiments",
];

const navLinks: Array<[string, string]> = [
  ["Work", "#work"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

/** Arrow that nudges out when its parent link is hovered or focused. */
function LinkArrow({ size = 17 }: { size?: number }) {
  return (
    <motion.span
      className="link-arrow"
      variants={{
        hidden: { x: 0, y: 0 },
        visible: { x: 0, y: 0 },
        rest: { x: 0, y: 0 },
        hover: { x: 2, y: -2 },
      }}
      transition={{ duration: 0.25, ease: EASE }}
    >
      <ArrowUpRight size={size} aria-hidden="true" />
    </motion.span>
  );
}

export default function Home() {
  const { item, reduced } = useEntryVariants();

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <main className="portfolio-shell min-h-screen overflow-x-hidden bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <ScrollProgress />

      <motion.header
        className="portfolio-nav"
        variants={stagger(0.06)}
        initial="hidden"
        animate="visible"
      >
        <motion.a className="portfolio-mark" href="#top" aria-label="Back to top" variants={item}>
          SU<span>.</span>
        </motion.a>
        <motion.nav aria-label="Main navigation" variants={stagger(0.05)}>
          {navLinks.map(([label, href]) => (
            <motion.a key={href} href={href} variants={item}>
              {label}
            </motion.a>
          ))}
        </motion.nav>
        <motion.a
          className="portfolio-nav-link"
          href="https://github.com/Dev-Shalom"
          target="_blank"
          rel="noreferrer"
          variants={item}
          whileHover="hover"
          whileFocus="hover"
        >
          GitHub <LinkArrow size={15} />
        </motion.a>
      </motion.header>

      <div id="top" className="portfolio-page">
        <motion.section
          className="portfolio-hero"
          aria-labelledby="hero-title"
          variants={stagger(0.1, 0.15)}
          initial="hidden"
          animate="visible"
        >
          <motion.p className="eyebrow" variants={item}>
            Full-stack developer / AI automation engineer
          </motion.p>
          <h1 id="hero-title">
            <MaskedLine delay={0.24}>I build useful software</MaskedLine>
            <MaskedLine delay={0.34}>
              <em>from idea to uptime.</em>
            </MaskedLine>
          </h1>
          <motion.div
            className="hero-bottomline"
            variants={stagger(0.08, 0.62)}
            initial="hidden"
            animate="visible"
          >
            <motion.p className="hero-summary" variants={item}>
              Shalom Uwagboe builds web applications, AI-powered tools, and automation systems that
              are meant to run in the real world.
            </motion.p>
            <motion.a
              className="text-link"
              href="#work"
              variants={item}
              whileHover="hover"
              whileFocus="hover"
            >
              See selected work <LinkArrow />
            </motion.a>
          </motion.div>
        </motion.section>

        <section id="work" className="portfolio-section" aria-labelledby="work-title">
          <Reveal className="section-heading">
            <RevealItem as="p" className="eyebrow">
              Selected work
            </RevealItem>
            <h2 id="work-title">
              <MaskedLine delay={0.1}>Built, shipped, and still in motion.</MaskedLine>
            </h2>
          </Reveal>

          <div className="project-list">
            {projects.map((project) => (
              <motion.article
                className="project-row"
                key={project.title}
                variants={stagger(0.07)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                <motion.div className="project-image-wrap" variants={item}>
                  <motion.img
                    src={project.image}
                    alt={`${project.title} project preview`}
                    className="project-image"
                    loading="lazy"
                    initial={reduced ? undefined : { scale: 1.06 }}
                    whileInView={reduced ? undefined : { scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 1.1, ease: EASE }}
                  />
                </motion.div>
                <div className="project-copy">
                  <motion.div className="project-meta" variants={item}>
                    <span>{project.number}</span>
                    <span>{project.type}</span>
                  </motion.div>
                  <motion.h3 variants={item}>{project.title}</motion.h3>
                  <motion.p variants={item}>{project.description}</motion.p>
                  <motion.div
                    className="tag-list"
                    aria-label={`${project.title} technologies`}
                    variants={item}
                  >
                    {project.stack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </motion.div>
                  <motion.a
                    className="text-link"
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    variants={item}
                    whileHover="hover"
                    whileFocus="hover"
                  >
                    View on GitHub <LinkArrow />
                  </motion.a>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="about" className="about-grid portfolio-section" aria-labelledby="about-title">
          <Reveal className="section-heading">
            <RevealItem as="p" className="eyebrow">
              A little context
            </RevealItem>
            <h2 id="about-title">
              <MaskedLine delay={0.1}>The work is practical by design.</MaskedLine>
            </h2>
          </Reveal>
          <Reveal className="about-content" gap={0.1}>
            <RevealItem as="p" className="about-lede">
              I like the part where a rough idea becomes a tool someone can actually use. That means
              thinking through the interface, connecting the systems behind it, and staying close to
              the problem.
            </RevealItem>
            <RevealItem className="about-columns">
              <div>
                <p className="small-label">Currently</p>
                <p>
                  IT Intern
                  <br />
                  NNPC E&amp;P Limited
                  <br />
                  <span>July 2026 — present</span>
                </p>
              </div>
              <div>
                <p className="small-label">Studying</p>
                <p>
                  Computer Science
                  <br />
                  Igbinedion University
                  <br />
                  <span>CGPA 4.44 / 5.0</span>
                </p>
              </div>
            </RevealItem>
          </Reveal>
        </section>

        <section
          className="capabilities-section portfolio-section"
          aria-labelledby="capabilities-title"
        >
          <Reveal className="section-heading">
            <RevealItem as="p" className="eyebrow">
              What I work on
            </RevealItem>
            <h2 id="capabilities-title">
              <MaskedLine delay={0.1}>A broad stack, kept focused on outcomes.</MaskedLine>
            </h2>
          </Reveal>
          <Reveal className="capability-list" as="ul" gap={0.07}>
            {capabilities.map((capability, index) => (
              <RevealItem as="li" key={capability}>
                <span>0{index + 1}</span>
                {capability}
              </RevealItem>
            ))}
          </Reveal>
        </section>

        <section id="contact" className="contact-section" aria-labelledby="contact-title">
          <Reveal gap={0.09}>
            <RevealItem as="p" className="eyebrow">
              Have a useful problem?
            </RevealItem>
            <h2 id="contact-title">
              <MaskedLine delay={0.08}>Let&apos;s talk about</MaskedLine>
              <MaskedLine delay={0.16}>
                <em>what to build next.</em>
              </MaskedLine>
            </h2>
            <RevealItem
              as="a"
              className="contact-email"
              href="mailto:code.devshalom@gmail.com"
              whileHover="hover"
              whileFocus="hover"
            >
              code.devshalom@gmail.com <LinkArrow size={22} />
            </RevealItem>
            <RevealItem className="contact-details">
              <span>
                <MapPin size={15} aria-hidden="true" /> Benin City, Nigeria
              </span>
              <a href="tel:+2349056529919">+234 905 652 9919</a>
            </RevealItem>
          </Reveal>
        </section>

        <Reveal className="portfolio-footer" as="footer" gap={0.06}>
          <RevealItem as="span">© {new Date().getFullYear()} Shalom Uwagboe</RevealItem>
          <RevealItem>
            <a
              href="https://github.com/Dev-Shalom"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="https://linkedin.com/in/devshalom"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a href="mailto:code.devshalom@gmail.com" aria-label="Email">
              <Mail size={18} />
            </a>
          </RevealItem>
        </Reveal>
      </div>
    </main>
  );
}
