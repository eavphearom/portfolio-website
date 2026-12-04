import { CodeXml as Github, ContactRound as Linkedin, Send } from 'lucide-react'
import { profile } from '../data/portfolio'
export function OptionalLink({ href, children, className = '' }) {
  return href ? <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a> : <span className={`${className} unavailable`} aria-disabled="true" title="Link has not been added yet">{children}<span className="sr-only"> â€” link not added yet</span></span>
}
export default function SocialLinks() {
  const icons = { GitHub: Github, LinkedIn: Linkedin, Telegram: Send }
  return <div className="social-links">{Object.entries(profile.socials).map(([name, href]) => { const Icon = icons[name]; return <OptionalLink key={name} href={href}><Icon size={17} /><span>{name}</span></OptionalLink> })}</div>
}

