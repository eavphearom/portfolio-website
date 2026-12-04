import { MotionConfig } from 'motion/react'
import Navbar from './components/Navbar'
import ScrollProgress from './components/ScrollProgress'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Services from './sections/Services'
import Contact from './sections/Contact'
import Footer from './components/Footer'
export default function App() {
  return <MotionConfig reducedMotion="user"><a className="skip-link" href="#main">Skip to content</a><ScrollProgress /><Navbar /><main id="main"><Hero /><About /><Skills /><Projects /><Experience /><Services /><Contact /></main><Footer /></MotionConfig>
}
