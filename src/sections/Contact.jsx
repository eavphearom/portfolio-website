import { useState } from 'react'
import { Mail, Send, Check } from 'lucide-react'
import Section, { Reveal } from '../components/Section'
import SocialLinks from '../components/Links'
import { profile } from '../data/portfolio'
export default function Contact() {
  const [status, setStatus] = useState('')
  function submit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    if (['name', 'subject', 'message'].some(key => !String(data.get(key)).trim())) { setStatus('Please enter a name, subject, and message using more than spaces.'); return }
    if (!profile.email) { setStatus('Your message has not been sent. Contact delivery is not configured yet. Please return when contact details are available.'); return }
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(data.get('subject'))}&body=${encodeURIComponent(`From: ${data.get('name')} <${data.get('email')}>\n\n${data.get('message')}`)}`
    setStatus('Your email app was requested. Review and send your message there; this website has not sent it.')
  }
  return <Section id="contact" label="LET'S CONNECT" title={<>Have an idea?<br />Let's build <span className="cyan">something<br className="desktop-break" /> meaningful.</span></>} className="contact-section"><div className="contact-grid"><Reveal className="contact-copy"><p>Have a project in mind, a question, or an opportunity? I'd love to hear what you're working on.</p><div className="contact-email"><Mail size={23} /><div><span>DROP ME A LINE</span>{profile.email ? <a href={`mailto:${profile.email}`}>{profile.email}</a> : <strong>Email to be added</strong>}</div></div><SocialLinks /><div className="contact-availability"><Check size={16} />Available for opportunities</div><p className="contact-location">Based in Phnom Penh, Cambodia</p></Reveal><Reveal><form onSubmit={submit} className="contact-form"><div className="grid sm:grid-cols-2 gap-5"><label>Your name<input name="name" autoComplete="name" placeholder="Your name" required maxLength={100} /></label><label>Email address<input type="email" name="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} /></label></div><label>Subject<input name="subject" placeholder="What do you have in mind?" required maxLength={180} /></label><label>Your message<textarea name="message" placeholder="Tell me a little about your idea…" required minLength={10} maxLength={5000} rows={5} /></label><button className="button primary" type="submit"><Send size={16} />{profile.email ? 'Prepare email' : 'Prepare message'}</button><p className="form-note">{profile.email ? 'Opens your email app so you can review and send.' : 'Delivery is not connected yet. This form will not send a message.'}</p>{status && <p className="form-status" role="status">{status}</p>}</form></Reveal></div></Section>
}
