import { useRef } from 'react'

export default function CTA() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section className="relative w-full h-[60vh] bg-[#050816] flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute w-full h-full bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-[--color-primary]/20 via-[#050816] to-[#050816]" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80vw] h-[40vh] bg-gradient-to-t from-[--color-purple]/30 to-transparent blur-3xl opacity-50" />
      </div>

      <div className="relative z-10 text-center px-4 flex flex-col items-center">
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter mb-10 text-gradient drop-shadow-[0_0_15px_rgba(0,245,255,0.3)]">
          The Journey <br /> Never Ends
        </h2>
        
        <button 
          onClick={handleScrollTop}
          className="group relative px-8 py-4 bg-transparent font-space font-bold uppercase tracking-widest text-white overflow-hidden rounded-full transition-all duration-300 hover:scale-105"
        >
          {/* Button Glow / Borders */}
          <div className="absolute inset-0 border border-[--color-primary]/50 rounded-full transition-colors group-hover:border-[--color-primary]" />
          <div className="absolute inset-0 bg-[--color-primary] opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-300" />
          
          {/* Animated Gradient Background inside button */}
          <div className="absolute inset-0 bg-gradient-to-r from-[--color-primary] to-[--color-purple] opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
          
          <span className="relative z-10 drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]">Start Again</span>
          
          {/* Spotlight Effect on Hover */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-[radial-gradient(circle_at_center,_white_0%,_transparent_50%)] opacity-0 group-hover:opacity-10 mix-blend-overlay transition-opacity duration-500 pointer-events-none" />
        </button>
      </div>
    </section>
  )
}
