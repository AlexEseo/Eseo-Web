// Reveal: a block softly fades in and rises a little when it scrolls into view (once).
// RevealGroup + RevealItem: the same, but the items inside appear one after another (cards, steps, rows).
// For people who ask their system for less motion, nothing moves: blocks are simply shown.
// Durations, easing, distance and the pause between items come from tokens.css (see motion-tokens.js).
// Pages that open from ready-made HTML (see lib/ready-html.js): what the visitor already sees on the first screen
// stays as it is (hiding it to fade it in again would blink); blocks further down the page still fade in on scroll.
// Props:
//   as:        which element to render ("div" by default; "section", "li"... also work)
//   delay:     extra wait in seconds before it starts (optional)
//   className and any other normal attributes
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { m, useInView, useReducedMotion } from "motion/react";
import { motionTokens } from "@/lib/motion-tokens";
import { startsFromReadyHtml } from "@/lib/ready-html";

// A block starts appearing as soon as its top edge comes a little into the screen (8% above the bottom edge),
// so tall blocks don't sit empty first and then pop in.
const viewport = { once: true, amount: 0, margin: "0% 0% -8% 0%" };

function hidden() {
  return { opacity: 0, y: motionTokens().revealDistance };
}
// The same hidden state, set at once — for blocks below the screen on a page opened from ready-made HTML.
function waiting() {
  return { ...hidden(), transition: { duration: 0 } };
}
function shown(delay = 0) {
  const t = motionTokens();
  return {
    opacity: 1,
    y: 0,
    transition: { duration: t.reveal, ease: t.easeOut, delay },
  };
}

// Decides what a block is doing: "hidden" (waits for the scroll), "waiting" (the same, hidden at once) or "shown".
//   Usual start: hidden → shown when it scrolls into view.
//   Start from ready-made HTML: shown; a block fully below the screen switches to waiting, then → shown on scroll.
function useRevealState() {
  const ref = useRef(null);
  const [fromHtml] = useState(startsFromReadyHtml);
  const [state, setState] = useState(fromHtml ? "shown" : "hidden");
  const inView = useInView(ref, viewport);
  useLayoutEffect(() => {
    if (fromHtml && ref.current && ref.current.getBoundingClientRect().top >= window.innerHeight) setState("waiting");
  }, [fromHtml]);
  useEffect(() => {
    if (inView) setState("shown");
  }, [inView]);
  return { ref, state, fromHtml };
}

function Reveal({ as = "div", delay = 0, children, ...props }) {
  const reduce = useReducedMotion();
  const { ref, state, fromHtml } = useRevealState();
  if (reduce) {
    const Tag = as;
    return <Tag {...props}>{children}</Tag>;
  }
  const Tag = m[as];
  const states = { hidden: hidden(), waiting: waiting(), shown: shown(delay) };
  return (
    <Tag ref={ref} initial={fromHtml ? false : states.hidden} animate={states[state]} {...props}>
      {children}
    </Tag>
  );
}

function RevealGroup({ as = "div", delay = 0, children, ...props }) {
  const reduce = useReducedMotion();
  const { ref, state, fromHtml } = useRevealState();
  if (reduce) {
    const Tag = as;
    return <Tag {...props}>{children}</Tag>;
  }
  const Tag = m[as];
  const variants = {
    hidden: {},
    waiting: {},
    shown: {
      transition: {
        staggerChildren: motionTokens().stagger,
        delayChildren: delay,
      },
    },
  };
  return (
    <Tag ref={ref} initial={fromHtml ? false : "hidden"} animate={state} variants={variants} {...props}>
      {children}
    </Tag>
  );
}

function RevealItem({ as = "div", children, ...props }) {
  const reduce = useReducedMotion();
  if (reduce) {
    const Tag = as;
    return <Tag {...props}>{children}</Tag>;
  }
  const Tag = m[as];
  return (
    <Tag variants={{ hidden: hidden(), waiting: waiting(), shown: shown() }} {...props}>
      {children}
    </Tag>
  );
}

export { Reveal, RevealGroup, RevealItem };
