import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Code2 } from 'lucide-react'

const links = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact']

export function Logo() {
  return <a href="#home" className="logo" aria-label="Eav Phearom home"><span><Code2 size={22} /></span>PHEAROM<span className="logo-dot">.</span></a>
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const pendingSection = useRef(null)
  const header = useRef(null)
  const menuButton = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActive(entry.target.id)
      })
    }, { rootMargin: '-15% 0px -60% 0px' })
    links.forEach(link => {
      const section = document.getElementById(link.toLowerCase())
      if (section) observer.observe(section)
    })
    const scroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', scroll, { passive: true })
    scroll()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', scroll)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const close = event => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 1025px)')
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false) }
    window.addEventListener('keydown', close)
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      window.removeEventListener('keydown', close)
      desktop.removeEventListener('change', closeOnDesktop)
    }
  }, [open])

  function navigateToSection(event, id) {
    // Preserve normal browser behavior for modified clicks and new tabs.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    pendingSection.current = id
    setOpen(false)
  }

  function finishNavigation() {
    const id = pendingSection.current
    pendingSection.current = null
    if (!id) return
    const section = document.getElementById(id)
    if (!section) return

    // Navigate after the menu exits so its animation cannot obscure the target.
    const offset = (header.current?.getBoundingClientRect().height ?? 80) + 20
    const top = id === 'home' ? 0 : section.getBoundingClientRect().top + window.scrollY - offset
    if (window.location.hash !== `#${id}`) window.history.pushState(null, '', `#${id}`)
    section.setAttribute('tabindex', '-1')
    section.focus({ preventScroll: true })
    section.addEventListener('blur', () => section.removeAttribute('tabindex'), { once: true })
    window.scrollTo({ top: Math.max(0, top), behavior: reducedMotion ? 'instant' : 'smooth' })
    setActive(id)
  }

  return (
    <header ref={header} className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <Logo />
        <nav aria-label="Main navigation" className="desktop-nav">
          {links.map(link => <a key={link} href={`#${link.toLowerCase()}`} className={active === link.toLowerCase() ? 'active' : ''} aria-current={active === link.toLowerCase() ? 'location' : undefined}>{link}</a>)}
        </nav>
        <div className="nav-right"><span className="availability"><i />Open to work</span><a href="#contact" className="button small">Let's talk</a></div>
        <button ref={menuButton} type="button" className={`menu-button ${open ? 'is-open' : ''}`} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
          <span className="menu-dots" aria-hidden="true"><i /><i /><i /></span>
        </button>
      </div>
      <AnimatePresence onExitComplete={finishNavigation}>
        {open && <motion.nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: reducedMotion ? 0 : 0.18 }}>
          <div className="mobile-nav-heading">EXPLORE THE PORTFOLIO</div>
          {links.map(link => {
            const id = link.toLowerCase()
            return <a key={link} href={`#${id}`} className={active === id ? 'active' : ''} aria-current={active === id ? 'location' : undefined} onClick={event => navigateToSection(event, id)}><span>{link}</span><span className="mobile-link-marker" aria-hidden="true" /></a>
          })}
          <div className="mobile-nav-footer">Eav Phearom <span>Full-Stack Developer</span></div>
        </motion.nav>}
      </AnimatePresence>
    </header>
  )
}
