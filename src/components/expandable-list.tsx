"use client";

import { Children, isValidElement, useState } from "react";
import { AnimatePresence, MotionConfig, motion, type Transition } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;
const expand: Transition = { duration: 0.5, ease: EASE };

/* shows the first `limit` rows, then reveals the rest */
export default function ExpandableList({
  children,
  limit = 3,
}: {
  children: React.ReactNode;
  limit?: number;
}) {
  const [open, setOpen] = useState(false);
  const rows = Children.toArray(children);
  const head = rows.slice(0, limit);
  const rest = rows.slice(limit);
  const keyOf = (row: React.ReactNode, i: number) => (isValidElement(row) && row.key) || i;

  return (
    <MotionConfig reducedMotion="user">
      {head.map((row, i) => (
        <div key={keyOf(row, i)} className={i > 0 ? "pt-2" : ""}>
          {row}
        </div>
      ))}

      <AnimatePresence initial={false}>
        {open &&
          rest.map((row, i) => (
            <ExpandRow key={keyOf(row, i)} delay={i * 0.035}>
              {row}
            </ExpandRow>
          ))}
      </AnimatePresence>

      {rest.length > 0 && (
        <button
          onClick={() => setOpen((v) => !v)}
          className="mt-3 text-xs text-muted hover:text-foreground transition-colors cursor-pointer"
        >
          {open ? "show less" : `+ ${rest.length} more`}
        </button>
      )}
    </MotionConfig>
  );
}

/* one revealed row: the height opens first (with side padding so nothing is clipped),
   then the content fades in once there's room; closing runs the other way */
function ExpandRow({ delay, children }: { delay: number; children: React.ReactNode }) {
  const [clipped, setClipped] = useState(true);
  return (
    <motion.div
      initial={{ height: 0 }}
      animate={{ height: "auto", transition: { ...expand, delay } }}
      exit={{ height: 0, transition: { ...expand, duration: 0.35, delay: 0.1 } }}
      onAnimationStart={() => setClipped(true)}
      onAnimationComplete={() => setClipped(false)}
      className={`-mx-2 px-2 ${clipped ? "overflow-hidden" : ""}`}
    >
      <motion.div
        className="pt-2"
        initial={{ opacity: 0, y: -2, filter: "blur(2px)" }}
        animate={{
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 0.45, ease: EASE, delay: delay + 0.18 },
        }}
        exit={{ opacity: 0, filter: "blur(2px)", transition: { duration: 0.15 } }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
