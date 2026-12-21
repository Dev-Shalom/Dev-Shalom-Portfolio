import { type ElementType, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  type Variants,
} from "framer-motion";

/** Editorial easing: fast out, long settle. Used for every entry transition. */
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Reveal once, when a fifth of the element is on screen. A threshold rather
 * than a negative bottom margin, so elements pinned to the end of the page
 * (the footer) can still satisfy it.
 */
const VIEWPORT = { once: true, amount: 0.2 } as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE } },
};

export const fadeUpStatic: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
};

export function stagger(gap = 0.08, delay = 0): Variants {
  return {
    hidden: {},
    visible: { transition: { staggerChildren: gap, delayChildren: delay } },
  };
}

/** True when the visitor asked for reduced motion; swap in the opacity-only variants. */
export function useEntryVariants() {
  const reduced = useReducedMotion();
  return { item: reduced ? fadeUpStatic : fadeUp, reduced: Boolean(reduced) };
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds of delay before the group starts. */
  delay?: number;
  gap?: number;
  as?: "div" | "section" | "article" | "header" | "footer" | "ul" | "li";
};

/**
 * Staggered scroll reveal. Children opt in by carrying the `item` variants,
 * use <RevealItem> for that, or spread `fadeUp` onto your own motion element.
 */
export function Reveal({ children, className, delay = 0, gap = 0.08, as = "div" }: RevealProps) {
  const Tag = motion[as] as ElementType;
  return (
    <Tag
      className={className}
      variants={stagger(gap, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      {children}
    </Tag>
  );
}

type RevealItemProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "p" | "h2" | "h3" | "span" | "li" | "a";
} & Record<string, unknown>;

export function RevealItem({ children, className, as = "div", ...rest }: RevealItemProps) {
  const { item } = useEntryVariants();
  const Tag = motion[as] as ElementType;
  return (
    <Tag className={className} variants={item} {...rest}>
      {children}
    </Tag>
  );
}

/**
 * Masked line reveal for display headings: the line slides up from behind its
 * own bounding box. Collapses to a plain fade under reduced motion.
 */
export function MaskedLine({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduced = useReducedMotion();

  // Driven entirely by the hidden/visible label the nearest motion ancestor is
  // on, so it stays in step with the surrounding stagger instead of running its
  // own viewport check.
  const variants: Variants = reduced
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.25, delay } },
      }
    : {
        hidden: { y: "108%" },
        visible: { y: 0, transition: { duration: 0.6, ease: EASE, delay } },
      };

  return (
    <span
      style={{
        display: "block",
        overflow: reduced ? undefined : "hidden",
        paddingBottom: reduced ? undefined : "0.08em",
      }}
    >
      <motion.span style={{ display: "block" }} variants={variants}>
        {children}
      </motion.span>
    </span>
  );
}

/** Hairline reading-progress indicator pinned under the header. */
export function ScrollProgress() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  if (reduced) return null;

  return <motion.div className="portfolio-progress" style={{ scaleX }} aria-hidden="true" />;
}

export { EASE, VIEWPORT, motion };
