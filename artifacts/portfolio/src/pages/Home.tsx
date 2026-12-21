import { useEffect } from "react";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import {
  EASE,
  MaskedLine,
  Reveal,
  RevealItem,
  motion,
  stagger,
  useEntryVariants,
} from "@/components/portfolio/motion";

type Project = {
  title: string;
  type: string;
  description: string;
  stack: string[];
  image?: string;
  href?: string;
  linkLabel?: string;
};

const projects: Project[] = [
  {
    title: "School management system",
    type: "Paid client project",
    description:
      "Built for a Nigerian school that was still using manual registers. It handles students, teachers, results, attendance, fees, inventory, expenses and a parents portal, with 14 modules in total including audit logs and data backup.",
    stack: ["Results", "Attendance", "Fees", "Parents portal"],
  },
  {
    title: "AI voice calling and lead follow-up",
    type: "Client work, United States",
    description:
      "Make.com workflows that pull contacts from CiviCRM and Google Sheets and send them to Bland AI for automated calls. The outcome of each call is logged back, so leads get called quickly instead of sitting there until someone remembers. I also built a workflow that posts to LinkedIn every day by itself. Other workflows I have built cover content strategy automation, weekly trending topic research, a job-match pipeline, and sponsor outreach with follow-up.",
    stack: ["Make.com", "Bland AI", "CiviCRM", "Google Sheets"],
  },
  {
    title: "Benin Life",
    type: "Own product, paused",
    description:
      "A browser life game for Benin City. It reached over 10,000 player signups around October and November 2026. It is paused for now while I sort out the database costs, and I plan to bring it back.",
    stack: ["Browser game", "10,000+ signups", "Supabase", "Paystack"],
    href: "https://playbeninlife.app",
    linkLabel: "Visit Benin Life",
  },
  {
    title: "Library management system",
    type: "Shipped product",
    description:
      "A database-backed library system for catalogs, borrowing records and student accounts. Deployed for four institutions, each with its own data and workflows.",
    stack: ["JavaScript", "HTML/CSS", "Database"],
    image: "/projects/iuo-library.png",
    href: "https://github.com/Dev-Shalom",
    linkLabel: "View on GitHub",
  },
  {
    title: "Edo Secure AI",
    type: "In progress",
    description:
      "A computer vision system for live camera and drone feeds, with automatic alerts for suspicious activity. It grew out of a school safe-transport idea I pitched with my team at Igbinedion University.",
    stack: ["Python", "OpenCV", "Computer vision"],
    image: "/projects/edo-secure.png",
    href: "https://github.com/Dev-Shalom",
    linkLabel: "View on GitHub",
  },
  {
    title: "Clippy and Campusly",
    type: "In progress",
    description:
      "Clippy is AI software for YouTube automation. You link your YouTube account when you sign up. It learns what you want to post, suggests topics, then helps with the script, captions, voiceover and animation. When a video is ready, a preview goes to your email for approval before anything is posted to your channel. Campusly is a marketplace for Nigerian university campuses, with vendors and event tickets. Both are still being built.",
    stack: ["AI automation", "YouTube", "Campus marketplace"],
    image: "/projects/yt-pipeline.png",
    href: "https://github.com/Dev-Shalom",
    linkLabel: "View on GitHub",
  },
];

const services = [
  {
    title: "AI voice calling and lead follow-up",
    note: "For businesses outside Nigeria. Your contacts are pulled from your CRM or Google Sheets and called through Bland AI. Each outcome is logged back where your team can see it.",
  },
  {
    title: "Make and n8n workflow builds",
    note: "Automations that connect the tools you already use. CRM syncing, social media auto-posting, content strategy and trending topic research, job-match pipelines, sponsor outreach and follow-up, notifications, and AI chatbots. One workflow, one clear job.",
  },
  {
    title: "School management systems",
    note: "For Nigerian schools still on manual registers. Students, teachers, results, attendance, fees, inventory and a parents portal in one dashboard.",
  },
  {
    title: "Full-stack builds and MVPs",
    note: "Web apps and websites for founders who need a working product. I am available 6+ hours a day, so delivery stays fast.",
  },
];

const packages = [
  {
    name: "Simple workflow",
    price: "From $300",
    note: "One Make or n8n workflow with one clear outcome. Up to 2 tools connected. Delivery in 2-3 days, 1 round of revisions.",
  },
  {
    name: "AI voice calling pilot",
    price: "$500",
    note: "Contacts from your CRM or Google Sheets, called through Bland AI, outcomes logged back. One call flow, tested with sample leads. Delivery in 2-3 days, 1 round of revisions.",
  },
  {
    name: "Automation standard",
    price: "$750-$1,500",
    note: "The full lead follow-up system, with paths for answered calls, no answers and callbacks. Delivery in 5-7 days, 2 rounds of revisions.",
  },
  {
    name: "Automation premium",
    price: "$3,000+",
    note: "Several workflows across sales and operations, or a monthly retainer for ongoing builds and fixes. Scoped per project.",
  },
  {
    name: "School systems",
    price: "From ₦800,000",
    note: "Core modules from ₦800,000. The full system with parents portal, inventory and audit log is ₦1,500,000. Multi-campus and custom work from ₦3,000,000.",
  },
];

const navLinks: Array<[string, string]> = [
  ["Services", "#services"],
  ["Work", "#work"],
  ["Packages", "#packages"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

export default function Home() {
  const { item, reduced } = useEntryVariants();

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <main className="portfolio-shell min-h-screen overflow-x-hidden bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <motion.header
        className="portfolio-nav"
        variants={stagger(0.05)}
        initial="hidden"
        animate="visible"
      >
        <motion.a className="portfolio-mark" href="#top" aria-label="Back to top" variants={item}>
          SU<span>.</span>
        </motion.a>
        <motion.nav aria-label="Main navigation" variants={stagger(0.04)}>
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
        >
         GitHub
        </motion.a>
      </motion.header>

      <div id="top" className="portfolio-page">
        <motion.section
          className="portfolio-hero"
          aria-labelledby="hero-title"
          variants={stagger(0.07, 0.05)}
          initial="hidden"
          animate="visible"
        >
          <motion.p className="hero-name" variants={item}>
            Shalom Uwagboe, Nigeria
          </motion.p>
          <h1 id="hero-title">
            <MaskedLine delay={0.08}>
              Full-stack developer and AI automation specialist who builds systems businesses
              actually run on.
            </MaskedLine>
          </h1>
          <motion.div
            className="hero-bottomline"
            variants={stagger(0.06, 0.3)}
            initial="hidden"
            animate="visible"
          >
            <motion.p className="hero-summary" variants={item}>
              I build AI automation for businesses outside Nigeria, and school management systems
              for schools here. Available 6+ hours a day, async with US clients.
            </motion.p>
            <motion.div className="hero-actions" variants={item}>
              <a className="cta-button" href="mailto:code.devshalom@gmail.com">
                Start a project
              </a>
              <a className="text-link" href="#work">
                See the work
              </a>
            </motion.div>
          </motion.div>
          <motion.ul className="hero-facts" variants={item}>
            <li>14-module school system, paid client project</li>
            <li>Benin Life, over 10,000 signups</li>
            <li>IT Intern, NNPC E&amp;P Limited</li>
          </motion.ul>
        </motion.section>

        <section id="services" className="capabilities-section portfolio-section" aria-labelledby="services-title">
          <Reveal className="section-heading">
            <h2 id="services-title">
              What I can build for you.
            </h2>
          </Reveal>
          <Reveal className="service-list" as="ul" gap={0.05}>
            {services.map((service) => (
              <RevealItem as="li" key={service.title}>
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.note}</p>
                </div>
              </RevealItem>
            ))}
          </Reveal>
        </section>

        <section id="work" className="portfolio-section" aria-labelledby="work-title">
          <Reveal className="section-heading">
            <h2 id="work-title">
              Work people use.
            </h2>
          </Reveal>

          <div className="project-list">
            {projects.map((project) => (
              <motion.article
                className={project.image ? "project-row" : "project-row project-row-text"}
                key={project.title}
                variants={stagger(0.05)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                {project.image ? (
                  <motion.div className="project-image-wrap" variants={item}>
                    <motion.img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="project-image"
                      loading="lazy"
                      initial={reduced ? undefined : { scale: 1.03 }}
                      whileInView={reduced ? undefined : { scale: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.6, ease: EASE }}
                    />
                  </motion.div>
                ) : null}
                <div className="project-copy">
                  <motion.p className="project-meta" variants={item}>
                    {project.type}
                  </motion.p>
                  <motion.h3 variants={item}>{project.title}</motion.h3>
                  <motion.p variants={item}>{project.description}</motion.p>
                  <motion.p className="tag-line" variants={item}>
                    {project.stack.join(", ")}
                  </motion.p>
                  {project.href ? (
                    <motion.a
                      className="text-link"
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      variants={item}
                    >
                      {project.linkLabel}
                    </motion.a>
                  ) : null}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="packages" className="capabilities-section portfolio-section" aria-labelledby="packages-title">
          <Reveal className="section-heading">
            <h2 id="packages-title">
              Starting prices, plain and clear.
            </h2>
          </Reveal>
          <div>
            <Reveal className="package-list" as="ul" gap={0.05}>
              {packages.map((pkg) => (
                <RevealItem as="li" key={pkg.name}>
                  <div>
                    <h3>{pkg.name}</h3>
                    <p>{pkg.note}</p>
                  </div>
                  <span className="package-price">{pkg.price}</span>
                </RevealItem>
              ))}
            </Reveal>
            <Reveal gap={0.05}>
              <RevealItem as="p" className="package-note">
                These are starting prices. The final price depends on how complex the work is. We
                can start small, with a simple workflow from $300 or a voice calling pilot for $500.
                You see it working, then we expand from there if it makes sense.
              </RevealItem>
            </Reveal>
          </div>
        </section>

        <section id="about" className="about-grid portfolio-section" aria-labelledby="about-title">
          <Reveal className="section-heading">
            <h2 id="about-title">
              A bit about me.
            </h2>
          </Reveal>
          <Reveal className="about-content" gap={0.07}>
            <RevealItem as="p" className="about-lede">
              I am a full-stack developer based in Nigeria. Most of my automation work is in
              Make.com and n8n, including AI voice calling and chatbots. I also build complete
              systems for schools and libraries, and my own products on the side.
            </RevealItem>
            <RevealItem className="about-columns">
              <div>
                <p className="small-label">Currently</p>
                <p>
                  IT Intern
                  <br />
                  NNPC E&amp;P Limited
                  <br />
                  <span>July 2026 to present</span>
                </p>
              </div>
              <div>
                <p className="small-label">Studying</p>
                <p>
                  Computer Science
                  <br />
                  Igbinedion University, Okada
                  <br />
                  <span>CGPA 4.44 / 5.0</span>
                </p>
              </div>
              <div>
                <p className="small-label">Certificate</p>
                <p>
                  Full-stack developer
                  <br />
                  NIIT Benin
                </p>
              </div>
              <div>
                <p className="small-label">Availability</p>
                <p>
                  6+ hours a day
                  <br />
                  <span>Async with US clients</span>
                </p>
              </div>
            </RevealItem>
          </Reveal>
        </section>

        <section id="contact" className="contact-section" aria-labelledby="contact-title">
          <Reveal gap={0.06}>
            <h2 id="contact-title">Tell me what you want to build.</h2>
            <RevealItem
              as="a"
              className="contact-email"
              href="mailto:code.devshalom@gmail.com"
            >
              code.devshalom@gmail.com
            </RevealItem>
            <RevealItem className="contact-details">
              <span>
                <MapPin size={15} aria-hidden="true" /> Benin City, Nigeria
              </span>
              <a href="tel:+2349056529919">+234 905 652 9919</a>
              <a href="https://linkedin.com/in/devshalom" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href="https://github.com/Dev-Shalom" target="_blank" rel="noreferrer">
                GitHub
              </a>
            </RevealItem>
          </Reveal>
        </section>

        <Reveal className="portfolio-footer" as="footer" gap={0.04}>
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
