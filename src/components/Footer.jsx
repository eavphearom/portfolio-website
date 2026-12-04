import { ChevronUp } from 'lucide-react'
import { Logo } from './Navbar'
import SocialLinks from './Links'
export default function Footer() { return <footer><div className="container"><div className="footer-top"><div><Logo /><p>Thoughtful code. Meaningful experiences.</p></div><SocialLinks /><a href="#home" className="back-top">Back to top<ChevronUp size={18} /></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Eav Phearom. All rights reserved.</span><span>Designed with intention. Built with React.</span></div></div></footer> }
