"use client";

import { motion, MotionConfig } from "framer-motion";

/** Respeita "reduzir movimento" do sistema em toda a área /equipa. */
export function MovimentoSeguro({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface AparecerProps {
  children: React.ReactNode;
  atraso?: number;
  className?: string;
}

/** Entrada suave ao entrar no ecrã. Subtil de propósito: sobe 16px e acende. */
export function Aparecer({ children, atraso = 0, className }: AparecerProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: atraso, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
