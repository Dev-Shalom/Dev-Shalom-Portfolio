import { type ElementType, type ReactNode, useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type Variants,
} from "framer-motion";

/**
 * One curve for the whole page: expo-out. Fast start, long soft settle.
 * This is the curve behind the Apple product-page feel: content arrives
 * quickly, then eases into place instead of stopping dead.
 */
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Reveal once, starting a little before the element reaches the lower
 * eighth of the screen, so the motion is already under way as it comes
 * into comfortable view instead of popping after it is fully visible.
 */
const VIEWPORT = { once: true, amount: 0.15, margin: "0px 0px -8% 0px" } as const;

/** Standard scroll reveal: 28px of travel over 0.75s. Felt, not flashy. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
};

/** Smaller travel for nav and footer pieces that sit close to the edge. */
export const fadeUpSmall: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

/**
 * Section headings: rise further and sharpen from a slight blur, the way
 * Apple headlines resolve as you scroll to them. Blur stays at 8px so it
 * never costs frames on a phone.
 */
export const headingReveal: Variants = {
  hidden: { opacity: 0, y: 36, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: EASE },
  },
};

/** Reduced motion: movement and blur removed, opacity kept. */
export const fadeUpStatic: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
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
  return {
    item: reduced ? fadeUpStatic : fadeUp,
    smallItem: reduced ? fadeUpStatic : fadeUpSmall,
    heading: reduced ? fadeUpStatic : headingReveal,
    reduced: Boolean(reduced),
  };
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
  /** Use the heading reveal (rise plus blur sharpen) instead of the standard one. */
  heading?: boolean;
} & Record<string, unknown>;

export function RevealItem({ children, className, as = "div", heading, ...rest }: RevealItemProps) {
  const { item, heading: headingVariant } = useEntryVariants();
  const Tag = motion[as] as ElementType;
  return (
    <Tag className={className} variants={heading ? headingVariant : item} {...rest}>
      {children}
    </Tag>
  );
}

/**
 * Masked line reveal for display headings: the line slides up from behind its
 * own bounding box over 0.9s. Collapses to a plain fade under reduced motion.
 */
export function MaskedLine({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduced = useReducedMotion();

  // Driven entirely by the hidden/visible label the nearest motion ancestor is
  // on, so it stays in step with the surrounding stagger instead of running its
  // own viewport check.
  const variants: Variants = reduced
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.3, delay } },
      }
    : {
        hidden: { y: "110%" },
        visible: { y: 0, transition: { duration: 0.9, ease: EASE, delay } },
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

/**
 * Counts up to a proof number once, when it scrolls into view. The final
 * value is what renders under reduced motion, and the count runs on a
 * motion value so React never re-renders per frame.
 */
export function CountUp({
  value,
  format = (n: number) => Math.round(n).toLocaleString("en-US"),
}: {
  value: number;
  format?: (n: number) => string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const count = useMotionValue(reduced ? value : 0);
  const text = useTransform(count, (n) => format(n));

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(count, value, { duration: 1.4, ease: EASE });
    return controls.stop;
  }, [inView, reduced, count, value]);

  return (
    <motion.span ref={ref} className="count-up">
      {text}
    </motion.span>
  );
}

export { EASE, VIEWPORT, motion };
