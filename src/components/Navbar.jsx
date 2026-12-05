
import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import Button from './Button'
import '../styles/navbar.css'

const navLinks = [
  { name: 'Home', href: '/', section: 'home' },
  { name: 'About', href: '/#about', section: 'about' },
  { name: 'Services', href: '/#services', section: 'services' },
  { name: 'Our Work', href: '/work', section: null },
  { name: 'Poster Works', href: '/posters', section: null },
  { name: 'Contact', href: '/#contact', section: 'contact' }
]

function Navbar () {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  useEffect(() => {
    if (location.hash) {
      const sectionId = location.hash.substring(1)

      const timer = setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: 'smooth'
        })
      }, 100)

      return () => clearTimeout(timer)
    }

    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname, location.hash])

  const closeMenu = () => setIsOpen(false)

  const handleTalk = () => {
    closeMenu()

    if (location.pathname !== '/') {
      navigate('/#contact')
    } else {
      document.getElementById('contact')?.scrollIntoView({
        behavior: 'smooth'
      })
    }
  }

  const renderNavLink = (link, index, mobile = false) => {
    const className = mobile ? 'navbar__mobile-link' : 'navbar__link'

    const content = (
      <>
        <span>{link.name}</span>

        {mobile && <ArrowUpRight size={20} />}

        {!mobile && <span className='navbar__link-line' />}
      </>
    )

    return (
      <motion.div
        key={link.name}
        initial={{
          opacity: 0,
          y: mobile ? 0 : -10,
          x: mobile ? -20 : 0
        }}
        animate={{ opacity: 1, y: 0, x: 0 }}
        transition={{
          delay: index * (mobile ? 0.06 : 0.08)
        }}
      >
        <Link
          to={link.href}
          className={className}
          onClick={() => {
            closeMenu()

            if (link.href === '/' && location.pathname === '/') {
              window.scrollTo({
                top: 0,
                behavior: 'smooth'
              })
            }
          }}
        >
          {content}
        </Link>
      </motion.div>
    )
  }

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className='navbar__container container'>

        {/* ZUGO BRANDING */}
        <Link
          to='/'
          className='navbar__brand'
          onClick={closeMenu}
          aria-label='ZUGO Private Limited home'
        >
          <img
            src='/logo/zugo-icon.png'
            alt='ZUGO symbol'
          />

          <div className='navbar__brand-text'>
            <div className='navbar__brand-name'>
              <span className='navbar__brand-title'>ZUGO</span>
              <span className='navbar__brand-company'>PRIVATE LIMITED</span>
            </div>

            <span className='navbar__brand-tagline'>
              YOUR GROWTH. OUR VISION.
            </span>
          </div>
        </Link>

        <nav className='navbar__links' aria-label='Main navigation'>
          {navLinks.map((link, index) => renderNavLink(link, index))}
        </nav>

        <div className='navbar__actions'>
          <Button className='navbar__cta' onClick={handleTalk}>
            Let's Talk
          </Button>
        </div>

        <button
          className='navbar__toggle'
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls='mobile-navigation'
        >
          <AnimatePresence mode='wait' initial={false}>
            <motion.span
              key={isOpen ? 'close' : 'open'}
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.18 }}
            >
              {isOpen ? <X size={25} /> : <Menu size={25} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id='mobile-navigation'
            className='navbar__mobile'
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            <nav className='navbar__mobile-links'>
              {navLinks.map((link, index) => renderNavLink(link, index, true))}

              <Button className='navbar__mobile-cta' onClick={handleTalk}>
                Let's Talk
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
