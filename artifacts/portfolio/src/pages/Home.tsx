import { useEffect, useRef } from "react";
import { useScroll, useSpring, useTransform } from "framer-motion";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import {
  CountUp,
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
    title: "Clipply",
    type: "Own product, in progress",
    description:
      "AI software for YouTube automation. You link your YouTube account when you sign up. It learns what you want to post, suggests topics, then helps with the script, captions, voiceover and animation. When a video is ready, a preview goes to your email for approval before anything is posted to your channel. Not public yet, the landing page is done and I am still building it.",
    stack: ["AI automation", "YouTube"],
    image: "/projects/yt-pipeline.png",
    href: "https://github.com/Dev-Shalom",
    linkLabel: "View on GitHub",
  },
  {
    title: "Campusly",
    type: "Own product, in progress",
    description:
      "A marketplace for Nigerian university campuses, starting with my own school. The food vendors section is done and I am testing it now, with events and ticket buying on the roadmap.",
    stack: ["Campus marketplace", "Vendors", "Events"],
    href: "https://campusly-sable.vercel.app/",
    linkLabel: "Visit Campusly",
  },
];

const animationWork = [
  {
    title: "Brand promo films",
    type: "Motion graphics for businesses",
    description:
      "Short animated promo films for real businesses, built frame by frame in code. Lemon Hairs, a hair brand film with a selector that scrolls, settles and bounces like a physical object. Vento Kitchen, two food films where every sound matches the movement on screen. Laidbyloe, a wig restyling promo. Each film gets its own colours, type and sound, never a template.",
    stack: ["Remotion", "GSAP", "Sound design", "Brand films"],
  },
  {
    title: "Sources Say Yes",
    type: "Animated story channel, 2.5D",
    description:
      "True stories told as vertical animated shorts. A hand-drawn character acts out every line of the narration inside a rich 3D world, with a flying camera, one-word captions and real sound effects on every event. Researched, source-attributed, and published on a daily schedule.",
    stack: ["2.5D animation", "Remotion", "Character acting", "YouTube Shorts"],
  },
  {
    title: "Oddmere",
    type: "Animated story channel, 3D",
    description:
      "A small animated town where every street lives under one impossible rule, and somebody always breaks it. Blocky 3D characters, a travelling camera, character voices in dialogue and a narrator who goes quiet while they speak. I write, stage, animate and sound-design every episode.",
    stack: ["3D animation", "Blender", "Character voices", "Storytelling"],
    href: "https://www.youtube.com/@OddmereTown",
    linkLabel: "Watch Oddmere",
  },
  {
    title: "Three Seconds Left",
    type: "Animated story channel, hybrid",
    description:
      "Decision moments from history. A hand-rigged character silently acts out the story while a captain narrator tells it, with documents, maps and timelines animating in behind him as the evidence. Squash, stretch and expression carry the emotion, the mouth never mouths the narration.",
    stack: ["Character rigging", "Motion graphics", "Remotion", "YouTube Shorts"],
    href: "https://www.youtube.com/@ThreeSecondsLeftHistory",
    linkLabel: "Watch Three Seconds Left",
  },
  {
    title: "Once Told Tales",
    type: "Animated story channel, history",
    description:
      "Benin and history tales told as animated shorts, with era dress, country-matched narration and a truth tag early in every story so legend is never passed off as fact.",
    stack: ["History shorts", "Narration", "TikTok"],
  },
];

const animationSkills = [
  "Remotion",
  "Blender",
  "GSAP",
  "Character rigging and acting",
  "Motion graphics",
  "Sound design with real recordings",
  "Captions synced to voice",
  "Vertical short-form storytelling",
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

/**
 * One project row. The image frame opens with a clip reveal while the
 * picture settles from 1.12, then drifts slowly against the scroll inside
 * its frame. Copy staggers in beside it. All transform and opacity.
 */
function ProjectRow({ project }: { project: Project }) {
  const { item, reduced } = useEntryVariants();
  const rowRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-22, 22]);

  return (
    <motion.article
      ref={rowRef}
      className={project.image ? "project-row" : "project-row project-row-text"}
      variants={stagger(0.09)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -8% 0px" }}
    >
      {project.image ? (
        <motion.div
          className="project-image-wrap"
          variants={{
            hidden: reduced
              ? { opacity: 0 }
              : { opacity: 0, clipPath: "inset(10% 5% 10% 5% round 18px)" },
            visible: {
              opacity: 1,
              clipPath: "inset(0% 0% 0% 0% round 0px)",
              transition: { duration: 1, ease: EASE },
            },
          }}
        >
          <motion.img
            src={project.image}
            alt={`${project.title} preview`}
            className="project-image"
            loading="lazy"
            style={{ y: imageY }}
            initial={reduced ? undefined : { scale: 1.14 }}
            whileInView={reduced ? undefined : { scale: 1.06 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1.1, ease: EASE }}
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
  );
}

const navLinks: Array<[string, string]> = [
  ["Services", "#services"],
  ["Work", "#work"],
  ["Animation", "#animation"],
  ["Packages", "#packages"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

export default function Home() {
  const { item, smallItem, reduced } = useEntryVariants();

  // Hero settles back as you scroll away from it: slight scale down,
  // a slower drift than the page, and a fade. Spring-smoothed so it
  // feels physical instead of locked to the scrollbar.
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroSmooth = useSpring(heroProgress, { stiffness: 70, damping: 24, mass: 0.6 });
  const heroY = useTransform(heroSmooth, [0, 1], [0, 90]);
  const heroScale = useTransform(heroSmooth, [0, 1], [1, 0.96]);
  const heroOpacity = useTransform(heroSmooth, [0, 0.85], [1, 0.15]);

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
        <motion.a className="portfolio-mark" href="#top" aria-label="Back to top" variants={smallItem}>
          SU<span>.</span>
        </motion.a>
        <motion.nav aria-label="Main navigation" variants={stagger(0.04)}>
          {navLinks.map(([label, href]) => (
            <motion.a key={href} href={href} variants={smallItem}>
              {label}
            </motion.a>
          ))}
        </motion.nav>
        <motion.a
          className="portfolio-nav-link"
          href="https://github.com/Dev-Shalom"
          target="_blank"
          rel="noreferrer"
          variants={smallItem}
        >
          GitHub
        </motion.a>
      </motion.header>

      <div id="top" className="portfolio-page">
        <motion.section
          ref={heroRef}
          className="portfolio-hero"
          aria-labelledby="hero-title"
          variants={stagger(0.09, 0.05)}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            className="hero-inner"
            style={
              reduced
                ? undefined
                : { y: heroY, scale: heroScale, opacity: heroOpacity }
            }
          >
          <motion.p className="hero-name" variants={item}>
            Shalom Uwagboe, Nigeria
          </motion.p>
          <h1 id="hero-title">
            <MaskedLine delay={0.08}>
              Full-stack developer, AI automation specialist and motion designer who builds systems
              businesses actually run on.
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
          <motion.ul
            className="hero-facts"
            variants={stagger(0.12)}
            initial="hidden"
            animate="visible"
          >
            <motion.li variants={item}>
              <CountUp value={14} />
              -module school system, paid client project
            </motion.li>
            <motion.li variants={item}>
              Benin Life, over <CountUp value={10000} /> signups
            </motion.li>
            <motion.li variants={item}>IT Intern, NNPC E&amp;P Limited, July to September 2026</motion.li>
          </motion.ul>
          </motion.div>
        </motion.section>

        <section id="services" className="capabilities-section portfolio-section" aria-labelledby="services-title">
          <Reveal className="section-heading">
            <RevealItem as="h2" id="services-title" heading>
              What I can build for you.
            </RevealItem>
          </Reveal>
          <Reveal className="service-list" as="ul" gap={0.1}>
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
            <RevealItem as="h2" id="work-title" heading>
              Work people use.
            </RevealItem>
          </Reveal>

          <div className="project-list">
            {projects.map((project) => (
              <ProjectRow key={project.title} project={project} />
            ))}
          </div>
        </section>


        <section id="animation" className="portfolio-section" aria-labelledby="animation-title">
          <Reveal className="section-heading">
            <RevealItem as="h2" id="animation-title" heading>
              I animate, too.
            </RevealItem>
          </Reveal>
          <Reveal gap={0.08}>
            <RevealItem as="p" className="about-lede">
              Motion design is the third leg of my work. I make animated promo films for
              businesses and run animated story channels of my own, writing, staging,
              animating and sound-designing every episode. The hook lands in the first
              second, every action you hear is an action you see, and nothing moves
              without a reason.
            </RevealItem>
          </Reveal>

          <div className="project-list">
            {animationWork.map((project) => (
              <ProjectRow key={project.title} project={project} />
            ))}
          </div>

          <Reveal className="service-list" as="ul" gap={0.06}>
            <RevealItem as="li">
              <div>
                <h3>Tools of the trade</h3>
                <p>{animationSkills.join(", ")}.</p>
              </div>
            </RevealItem>
          </Reveal>
        </section>

        <section id="packages" className="capabilities-section portfolio-section" aria-labelledby="packages-title">
          <Reveal className="section-heading">
            <RevealItem as="h2" id="packages-title" heading>
              Starting prices, plain and clear.
            </RevealItem>
          </Reveal>
          <div>
            <Reveal className="package-list" as="ul" gap={0.1}>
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
            <RevealItem as="h2" id="about-title" heading>
              A bit about me.
            </RevealItem>
          </Reveal>
          <Reveal className="about-content" gap={0.12}>
            <RevealItem as="p" className="about-lede">
              I am a full-stack developer based in Nigeria. Most of my automation work is in
              Make.com and n8n, including AI voice calling and chatbots. I also build complete
              systems for schools and libraries, and my own products on the side.
            </RevealItem>
            <motion.div className="about-columns" variants={stagger(0.1)}>
              <motion.div variants={item}>
                <p className="small-label">Experience</p>
                <p>
                  IT Intern
                  <br />
                  NNPC E&amp;P Limited
                  <br />
                  <span>July to September 2026</span>
                </p>
              </motion.div>
              <motion.div variants={item}>
                <p className="small-label">Studying</p>
                <p>
                  Computer Science
                  <br />
                  Igbinedion University, Okada
                  <br />
                  <span>CGPA 4.44 / 5.0</span>
                </p>
              </motion.div>
              <motion.div variants={item}>
                <p className="small-label">Certificate</p>
                <p>
                  Full-stack developer
                  <br />
                  NIIT Benin
                </p>
              </motion.div>
              <motion.div variants={item}>
                <p className="small-label">Availability</p>
                <p>
                  6+ hours a day
                  <br />
                  <span>Async with US clients</span>
                </p>
              </motion.div>
            </motion.div>
          </Reveal>
        </section>

        <section id="contact" className="contact-section" aria-labelledby="contact-title">
          <Reveal gap={0.12}>
            <h2 id="contact-title">
              <MaskedLine>Tell me what you want to build.</MaskedLine>
            </h2>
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
