import { useEffect, useState } from 'react'
import './Navbar.css'

interface NavbarProps {
  name: string
}

const navigationLinks = [
  { label: 'Lär känna mig', href: '#om-mig' },
  { label: 'Projekt', href: '#projekt' },
  { label: 'Kompetenser', href: '#kompetenser' },
  { label: 'Erfarenhet', href: '#erfarenhet' },
  { label: 'Utbildning', href: '#utbildning' },
  { label: 'Kontakt', href: '#kontakt' },
]

export function Navbar({ name }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 12)

    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })

    return () => window.removeEventListener('scroll', updateScrollState)
  }, [])

  return (
    <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
      <nav className="navbar page-shell" aria-label="Huvudnavigation">
        <a
          className="brand"
          href="#top"
          onClick={() => setIsMenuOpen(false)}
        >
          {name}
        </a>
        <button
          className={`menu-toggle${isMenuOpen ? ' is-open' : ''}`}
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          aria-label={isMenuOpen ? 'Stäng meny' : 'Öppna meny'}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <ul
          className={`nav-links${isMenuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
        >
          {navigationLinks.map(({ label, href }) => (
            <li key={href}>
              <a href={href} onClick={() => setIsMenuOpen(false)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
