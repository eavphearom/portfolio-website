import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30, restDelta: 0.001 })
  const reducedMotion = useReducedMotion()

  return <motion.div aria-hidden="true" className="scroll-progress" style={{ scaleX: reducedMotion ? scrollYProgress : progress }} />
}
