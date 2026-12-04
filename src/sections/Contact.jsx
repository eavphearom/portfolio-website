import { Mail, Send, Check, ContactRound, UsersRound, Music2, CodeXml } from 'lucide-react'
import Section, { Reveal } from '../components/Section'
import { OptionalLink } from '../components/Links'
import { profile } from '../data/portfolio'

export default function Contact() {
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`
  const contacts = [
    { name: 'Email', icon: Mail, href: profile.email ? gmail : null, detail: profile.email, action: 'Compose in Gmail', primary: true },
    { name: 'Telegram', icon: Send, href: profile.socials.Telegram, detail: 'Let’s start a conversation.', action: 'Open Telegram' },
    { name: 'LinkedIn', icon: ContactRound, href: profile.socials.LinkedIn, detail: 'Connect with me professionally.', action: 'View profile' },
    { name: 'Facebook', icon: UsersRound, href: profile.contactSocials?.Facebook, detail: 'Find me on Facebook.', action: 'View profile' },
    { name: 'TikTok', icon: Music2, href: profile.contactSocials?.TikTok, detail: 'Find me on TikTok.', action: 'View profile' },
  ]

  return (
    <Section id="contact" label="LET'S CONNECT" title={<>Have an idea?<br />Let's build <span className="cyan">something<br className="desktop-break" /> meaningful.</span></>} className="contact-section">
      <div className="contact-direct-layout">
        <Reveal className="contact-copy">
          <p>Have a project in mind, a question, or an opportunity? Choose your preferred way to connect. I'd love to hear what you're working on.</p>
          <div className="contact-availability"><Check size={16} />Available for opportunities</div>
          <p className="contact-location">Based in Phnom Penh, Cambodia</p>
          <OptionalLink className="contact-github" href={profile.socials.GitHub}><CodeXml size={18} />Explore my GitHub</OptionalLink>
          <p className="contact-gmail-note">Email opens a new Gmail draft. Sign in to your Google account, write your message, and send it when you're ready.</p>
        </Reveal>
        <div className="contact-channel-grid">
          {contacts.map(({ name, icon: Icon, href, detail, action, primary }, index) => (
            <Reveal key={name} delay={(index % 2) * 0.08} className={primary ? 'contact-channel-wide' : ''}>
              <OptionalLink href={href} className={`contact-channel ${primary ? 'contact-channel-primary' : ''}`}>
                <span className="contact-channel-icon"><Icon size={23} strokeWidth={1.6} /></span>
                <span className="contact-channel-content"><strong>{name}</strong><span>{href ? detail : 'Profile link coming soon'}</span><span className="contact-channel-action">{href ? action : 'Not available yet'}</span></span>
              </OptionalLink>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
