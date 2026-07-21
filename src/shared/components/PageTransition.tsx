"use client";
import { motion, useReducedMotion } from "framer-motion"; import { usePathname } from "next/navigation"; import type { ReactNode } from "react";
export function PageTransition({ children }: { children: ReactNode }) { const pathname = usePathname(); const reduced = useReducedMotion(); return <motion.div key={pathname} initial={reduced ? false : { opacity: 0, y: 28, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: .58, ease: [.22,1,.36,1] }}>{children}</motion.div>; }
