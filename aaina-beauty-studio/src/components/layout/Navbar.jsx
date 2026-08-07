import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Scissors } from 'lucide-react'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Academy', href: '#academy' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setIsMobileMenuOpen(false)
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-500 border-b ${isScrolled ? 'glass shadow-lg py-3 bg-dark-text/95 backdrop-blur-xl border-white/20' : 'bg-dark-text/100 backdrop-blur-xl py-4 border-white/20'}`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-3 no-underline min-w-0">
            <img
              src="/images/aaina-logo.jpg"
              alt="Aaina Beauty Studio logo"
              className="w-12 h-12 sm:w-14 sm:h-14 object-contain rounded-xl shadow-md"
            />
            <div className="flex flex-col min-w-0">
              <span className={`font-playfair text-xl sm:text-2xl font-bold tracking-wide transition-colors duration-300 ${isScrolled ? 'text-dark-text' : 'text-white'
                }`}>
                Aaina
              </span>
              <span className={`text-[10px] sm:text-xs tracking-[3px] uppercase transition-colors duration-300 ${isScrolled ? 'text-light-text' : 'text-white/80'
                }`}>
                Beauty Studio
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-sm sm:text-base font-semibold tracking-wide transition-all duration-300 text-white hover:text-rose-gold no-underline relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-rose-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={`lg:hidden p-3 rounded-2xl mr-2 transition-colors duration-300 border border-white/15 ${isScrolled ? 'text-white bg-white/10 hover:bg-white/20' : 'text-white bg-white/10 hover:bg-white/20'}`}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-dark-text/95 border-t border-white/10 shadow-2xl"
          >
            <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col gap-3">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="text-white font-semibold py-3 px-4 rounded-2xl bg-white/5 no-underline hover:bg-white/10 hover:text-rose-gold transition-colors duration-300"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a
                href="https://wa.me/9779861575600?text=Hi%20Aaina%20Beauty%20Studio!%20I'd%20like%20to%20book%20an%20appointment."
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-gradient-primary text-white px-6 py-3 rounded-xl text-base font-semibold font-montserrat tracking-wide text-center no-underline mt-1 w-full"
              >
                Book Appointment
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
