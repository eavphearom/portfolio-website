import { motion, useReducedMotion } from 'motion/react'

const ease = [0.22, 1, 0.36, 1]

export function Reveal({ children, className = '', delay = 0 }) {
  const reducedMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reducedMotion ? 0 : 0.75, delay: reducedMotion ? 0 : delay, ease }}
    >
      {children}
    </motion.div>
  )
}

export default function Section({ id, label, title, description, children, className = '' }) {
  const reducedMotion = useReducedMotion()
  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
  }

  return (
    <section id={id} className={`section ${className}`}>
      <div className="container">
        <motion.div
          className="section-heading"
          initial={reducedMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ visible: { transition: { staggerChildren: reducedMotion ? 0 : 0.1 } } }}
        >
          <motion.span className="eyebrow" variants={item}>
            <motion.span
              aria-hidden="true"
              style={{ transformOrigin: 'left' }}
              variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1, transition: { duration: 0.65, ease } } }}
            />
            {label}
          </motion.span>
          <motion.h2 variants={item}>{title}</motion.h2>
          {description && <motion.p variants={item}>{description}</motion.p>}
        </motion.div>
        {children}
      </div>
    </section>
  )
}
