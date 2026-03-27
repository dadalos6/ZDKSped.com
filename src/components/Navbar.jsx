import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-dark/90 backdrop-blur-md shadow-lg shadow-black/30'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-20">
        <a href="#" className="flex items-center">
          <img
            src="/logo.png"
            alt="ZDK Spedicion"
            className="h-10 md:h-12 filter invert brightness-200"
          />
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-gray-light font-heading text-sm uppercase tracking-[0.2em] hover:text-cat-yellow transition-colors duration-300 group"
            >
              {link.label}
              <span className="absolute bottom-[-4px] left-0 w-full h-[2px] bg-cat-yellow scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>
          ))}
          <a
            href="#contacto"
            className="bg-cat-yellow text-dark font-heading font-bold text-sm uppercase tracking-wider px-6 py-2.5 hover:bg-cat-yellow-light transition-colors duration-300"
          >
            Presupuesto
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-gray-light hover:text-cat-yellow transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed top-0 right-0 w-72 h-screen bg-dark-card/98 backdrop-blur-xl z-50 flex flex-col pt-24 px-8 gap-8 border-l border-cat-yellow/10"
          >
            <button
              className="absolute top-6 right-6 text-gray-light hover:text-cat-yellow"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <X size={28} />
            </button>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-gray-light font-heading text-xl uppercase tracking-wider hover:text-cat-yellow transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={() => setMobileOpen(false)}
              className="bg-cat-yellow text-dark font-heading font-bold text-center uppercase tracking-wider px-6 py-3 mt-4"
            >
              Presupuesto
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-40 md:hidden"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>
    </nav>
  )
}
