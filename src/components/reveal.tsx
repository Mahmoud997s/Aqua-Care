"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion } from "framer-motion";

export const EASE_SMOOTH: [number, number, number, number] = [0.22, 1, 0.36, 1];

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return isMobile;
}

export function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const isMobile = useIsMobile();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1, margin: "0px 0px -24px 0px" }}
      transition={{ duration: isMobile ? 0.26 : 0.56, ease: EASE_SMOOTH }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGrid({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const isMobile = useIsMobile();

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.08, margin: "0px 0px -24px 0px" }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: isMobile ? 0.04 : 0.065,
            delayChildren: isMobile ? 0.02 : 0.04,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const isMobile = useIsMobile();

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 12 },
        show: {
          opacity: 1,
          y: 0,
          transition: {
            duration: isMobile ? 0.24 : 0.5,
            ease: EASE_SMOOTH,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
