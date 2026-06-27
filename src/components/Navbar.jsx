import { useState, useEffect } from 'react'

const navLinks = [
  { name: 'Journey', href: '#hero' },
  { name: 'Forest', href: '#forest' },
  { name: 'Ocean', href: '#ocean' },
  { name: 'Mountains', href: '#mountains' },
  { name: 'Future', href: '#future-city' },
  { name: 'Space', href: '#space' },
  { name: 'Finale', href: '#digital-universe' }
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'glassmorphism py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold font-space text-white tracking-widest">
          JBR<span className="text-[--color-primary]">.</span>
        </a>
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm uppercase tracking-widest hover:text-[--color-primary] transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-[--color-primary] transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}
