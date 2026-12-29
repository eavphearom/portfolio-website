import { useEffect, useRef, useState } from 'react'
import { CodeXml as Github, ExternalLink, X, Layers } from 'lucide-react'
import Section, { Reveal } from '../components/Section'
import ProjectPreview from '../components/ProjectPreview'
import { OptionalLink } from '../components/Links'
import { projects } from '../data/portfolio'
export default function Projects() {
  const [selected, setSelected] = useState(projects[0])
  const dialog = useRef(null)
  const scrollTimeout = useRef(null)

  // Keep the native, draggable scrollbar; only animate its visibility.
  function hideScrollbar() {
    window.clearTimeout(scrollTimeout.current)
    dialog.current?.classList.remove('is-scrolling')
  }

  function handleScroll() {
    dialog.current?.classList.add('is-scrolling')
    window.clearTimeout(scrollTimeout.current)
    scrollTimeout.current = window.setTimeout(hideScrollbar, 900)
  }

  useEffect(() => () => window.clearTimeout(scrollTimeout.current), [])
  function open(project) { hideScrollbar(); setSelected(project); dialog.current.showModal(); document.body.style.overflow = 'hidden' }
  function close() { dialog.current.close() }
  return <Section id="projects" label="SELECTED WORK" title={<>Ideas into code.<br /><span className="muted-heading">Code into reality.</span></>} description="Personal explorations and professional contributions. Built to solve real problems."><div className="projects-grid">{projects.map((project, index) => <Reveal delay={(index % 2) * 0.12} className="project-card" key={project.id}><ProjectPreview project={project} /><div className="project-content"><div className="project-meta"><span>{project.category}</span><span className={project.type === 'Company contribution' ? 'company-badge' : ''}>{project.type}</span></div><h3>{project.name}</h3><p>{project.description}</p><div className="tags">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div><div className="project-actions"><button onClick={() => open(project)}>View case study <Layers size={15} /></button><OptionalLink href={project.github}><Github size={16} /><span>{project.backendGithub ? "Frontend" : "GitHub"}</span></OptionalLink>{project.backendGithub ? <OptionalLink href={project.backendGithub}><Github size={16} /><span>Backend</span></OptionalLink> : <OptionalLink href={project.demo}><ExternalLink size={15} /><span>Live demo</span></OptionalLink>}</div></div></Reveal>)}</div><dialog ref={dialog} className="case-dialog" onScroll={handleScroll} aria-labelledby="case-title" onClose={() => { hideScrollbar(); document.body.style.overflow = '' }} onClick={e => { if (e.target === e.currentTarget) close() }}><div className="case-content"><button className="dialog-close" aria-label="Close case study" onClick={close}><X /></button><span className="eyebrow">{selected.type}</span><h2 id="case-title">{selected.name}</h2><p>{selected.description}</p><ProjectPreview project={{ ...selected, id: `${selected.id}-modal` }} /><h3>Main features</h3><ul>{selected.features.map(feature => <li key={feature}>{feature}</li>)}</ul><h3>My contributions</h3><p>{selected.contribution}</p><h3>Technology stack</h3><div className="tags">{selected.technologies.map(tech => <span key={tech}>{tech}</span>)}</div><h3>Workflow overview</h3><div className="architecture">{selected.flow.map(step => <span key={step}>{step}</span>)}</div><p className="case-note">{selected.screenshot ? `${selected.imageKind || "Project screenshot"} supplied by Eav Phearom. Workflow shown as a high-level overview.` : "Illustrative concept preview and high-level workflow. Actual screenshots will be added when available."}</p><div className="flex flex-wrap gap-4"><OptionalLink className="button" href={selected.github}><Github size={16} />{selected.backendGithub ? "Frontend code" : "GitHub"}</OptionalLink>{selected.backendGithub && <OptionalLink className="button" href={selected.backendGithub}><Github size={16} />Backend code</OptionalLink>}{(!selected.backendGithub || selected.demo) && <OptionalLink className="button" href={selected.demo}><ExternalLink size={16} />Live demo</OptionalLink>}{selected.admin && <OptionalLink className="button" href={selected.admin}><ExternalLink size={16} />Admin demo</OptionalLink>}</div></div></dialog></Section>
}

