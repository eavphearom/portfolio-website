import { useRef } from 'react'
import { motion, useReducedMotion, useScroll } from 'motion/react'
import Section, { Reveal } from '../components/Section'
import { experience } from '../data/portfolio'

export default function Experience() {
  const timeline = useRef(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: timeline, offset: ['start 80%', 'end 65%'] })

  return (
    <Section id="experience" label="MY JOURNEY" title={<>Always building.<br /><span className="muted-heading">Always learning.</span></>}>
      <div ref={timeline} className="timeline">
        <motion.span className="timeline-progress" aria-hidden="true" style={{ scaleY: reducedMotion ? 1 : scrollYProgress }} />
        {experience.map((item, index) => (
          <Reveal className="timeline-item" key={item.category} delay={index * 0.06}>
            <span className="timeline-node" />
            <span className="eyebrow">{item.category}</span>
            <div><h3>{item.title}</h3><span className="timeline-subtitle">{item.subtitle}</span><p>{item.description}</p></div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
