import { PanelsTopLeft, Server, Database, Workflow, Code2 } from 'lucide-react'
import Section, { Reveal } from '../components/Section'
import { skills } from '../data/portfolio'
const icons = [PanelsTopLeft, Server, Database, Workflow]
export default function Skills() { return <Section id="skills" label="TECHNICAL ARSENAL" title={<>Technologies I <span className="muted-heading">work with.</span></>} description="The right tools for every layer of the experience."><div className="grid md:grid-cols-2 gap-5">{skills.map((skill, index) => { const Icon = icons[index]; return <Reveal className="skill-card" key={skill.title} delay={index * 0.06}><div className="card-icon"><Icon size={22} /></div><h3>{skill.title}</h3><p>{skill.description}</p><div className="skill-tags">{skill.items.map(item => <span key={item}><Code2 size={13} />{item}</span>)}</div></Reveal> })}</div></Section> }
