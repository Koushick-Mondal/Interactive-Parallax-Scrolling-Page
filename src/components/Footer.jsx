import { FaTwitter, FaGithub, FaDribbble, FaLinkedin } from 'react-icons/fa'

export default function Footer() {
  const socials = [
    { icon: <FaTwitter size={20} />, href: '#' },
    { icon: <FaGithub size={20} />, href: '#' },
    { icon: <FaDribbble size={20} />, href: '#' },
    { icon: <FaLinkedin size={20} />, href: '#' }
  ]

  return (
    <footer className="relative w-full py-8 border-t border-white/10 glassmorphism z-50">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} Journey Beyond Reality. All rights reserved.
        </div>
        
        <div className="flex space-x-6">
          {socials.map((social, i) => (
            <a 
              key={i} 
              href={social.href}
              className="text-gray-400 hover:text-[--color-primary] transition-all duration-300 hover:scale-125 hover:-translate-y-1"
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
