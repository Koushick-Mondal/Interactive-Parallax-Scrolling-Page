import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

export default function DigitalUniverse() {
  const container = useRef(null)
  const grid = useRef(null)
  const cards = useRef(null)
  const shapes = useRef(null)

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      }
    })

    tl.to(grid.current, { rotationX: 60, scale: 1.5, y: '20%', ease: 'none' }, 0)
    tl.to(shapes.current, { y: '-30%', rotation: 45, ease: 'none' }, 0)
    
    // Cards stagger up
    if (cards.current) {
      const cardElements = cards.current.children
      tl.from(cardElements, {
        y: 200,
        opacity: 0,
        stagger: 0.1,
        ease: 'power3.out'
      }, 0.2)
      tl.to(cardElements, {
        y: '-50%',
        stagger: 0.05,
        ease: 'none'
      }, 0.5)
    }

  }, { scope: container })

  return (
    <section 
      ref={container}
      id="digital-universe"
      className="relative w-full min-h-[150vh] bg-[#050816] overflow-hidden flex flex-col items-center justify-center py-32"
    >
      {/* Aurora Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-[#7C3AED] rounded-full blur-[150px] opacity-40 animate-[pulse_8s_ease-in-out_infinite]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-[#00F5FF] rounded-full blur-[150px] opacity-30 animate-[pulse_10s_ease-in-out_infinite_reverse]" />
      </div>

      {/* Digital Grid (3D perspective) */}
      <div className="absolute inset-0 z-10 flex items-center justify-center perspective-[1000px] overflow-hidden opacity-20">
        <div 
          ref={grid} 
          className="w-[200vw] h-[200vh] bg-[linear-gradient(transparent_95%,_#00F5FF_100%),_linear-gradient(90deg,_transparent_95%,_#00F5FF_100%)] bg-[size:50px_50px]"
          style={{ transform: 'rotateX(75deg) translateY(-20%)' }}
        />
      </div>

      {/* Floating Geometric Shapes */}
      <div ref={shapes} className="absolute inset-0 z-20 pointer-events-none flex justify-around items-center">
        <div className="w-32 h-32 border-4 border-[#F97316]/50 rounded-xl animate-[spin_15s_linear_infinite]" />
        <div className="w-40 h-40 border-4 border-[#00F5FF]/50 rounded-full animate-[spin_20s_linear_infinite_reverse]" />
        <div className="w-24 h-24 border-4 border-[#7C3AED]/50 rotate-45 animate-[pulse_4s_ease-in-out_infinite]" />
      </div>

      {/* Content */}
      <div className="relative z-30 text-center max-w-4xl px-4 mb-32">
        <h2 className="text-6xl md:text-8xl font-bold uppercase mb-6 text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.8)]">
          The Singularity
        </h2>
        <p className="text-xl md:text-2xl text-gray-300 font-light tracking-widest uppercase">
          Everything converges into code.
        </p>
      </div>

      {/* Glass Cards */}
      <div ref={cards} className="relative z-40 w-full max-w-6xl px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: 'Data', color: 'from-[#00F5FF]/20 to-transparent', border: 'border-[#00F5FF]/30' },
          { title: 'Logic', color: 'from-[#7C3AED]/20 to-transparent', border: 'border-[#7C3AED]/30' },
          { title: 'Creation', color: 'from-[#F97316]/20 to-transparent', border: 'border-[#F97316]/30' }
        ].map((card, i) => (
          <div 
            key={i} 
            className={`glassmorphism h-[400px] rounded-3xl border ${card.border} bg-gradient-to-b ${card.color} p-8 flex flex-col justify-end transition-transform duration-500 hover:scale-105 hover:-translate-y-4`}
          >
            <h3 className="text-3xl font-space font-bold mb-4">{card.title}</h3>
            <div className="w-full h-[1px] bg-white/20 mb-4" />
            <p className="text-gray-300 font-light">The fundamental building blocks of the digital reality, shaping the world one line of code at a time.</p>
          </div>
        ))}
      </div>
    </section>
  )
}
