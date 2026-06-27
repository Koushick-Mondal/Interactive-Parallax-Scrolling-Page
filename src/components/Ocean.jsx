import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

export default function Ocean() {
  const container = useRef(null)
  const rays = useRef(null)
  const fg = useRef(null)
  const content = useRef(null)

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      }
    })

    tl.to(rays.current, { y: '20%', opacity: 0.8, ease: 'none' }, 0)
    tl.to(fg.current, { y: '-30%', ease: 'none' }, 0)
    tl.from(content.current, { y: 100, opacity: 0, ease: 'power2.out' }, 0.2)
  }, { scope: container })

  return (
    <section 
      ref={container}
      id="ocean"
      className="relative w-full h-[150vh] bg-[#001d3d] overflow-hidden flex items-center justify-center"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#021114] via-[#003566] to-[#000814]" />

      {/* Light Rays */}
      <div ref={rays} className="absolute top-0 left-0 w-full h-full z-10 flex justify-center opacity-30 origin-top">
        <div className="w-[10%] h-[150%] bg-gradient-to-b from-[#00F5FF]/40 to-transparent rotate-[-15deg] blur-2xl origin-top" />
        <div className="w-[15%] h-[120%] bg-gradient-to-b from-[#00F5FF]/30 to-transparent rotate-[10deg] blur-2xl origin-top" />
      </div>

      {/* Bubbles */}
      <div className="absolute inset-0 z-20">
        {[...Array(20)].map((_, i) => (
          <div 
            key={`bubble-${i}`}
            className="absolute rounded-full border border-white/30 bg-white/10 animate-[floatUp_5s_linear_infinite]"
            style={{
              width: Math.random() * 20 + 5 + 'px',
              height: Math.random() * 20 + 5 + 'px',
              left: Math.random() * 100 + '%',
              bottom: '-5%',
              animationDuration: `${Math.random() * 4 + 4}s`,
              animationDelay: `${Math.random() * 5}s`
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div ref={content} className="relative z-30 text-center max-w-3xl px-4">
        <h2 className="text-6xl md:text-8xl font-bold uppercase mb-6 text-[--color-blue] drop-shadow-[0_0_15px_rgba(37,99,235,0.8)]">
          The Abyss
        </h2>
        <p className="text-xl text-blue-200/80 font-light leading-relaxed glassmorphism p-6 rounded-2xl">
          Dive deep into the tranquil depths where pressure creates diamonds and darkness reveals inner light.
        </p>
      </div>

      {/* Foreground Abstract Corals */}
      <div ref={fg} className="absolute -bottom-[20%] w-full h-1/2 z-40 flex justify-between pointer-events-none">
        <div className="w-[30%] h-full bg-[#001524] rounded-tr-[100px] blur-sm opacity-90" />
        <div className="w-[40%] h-[80%] bg-[#001524] rounded-tl-[150px] blur-md opacity-90 self-end" />
      </div>
    </section>
  )
}
